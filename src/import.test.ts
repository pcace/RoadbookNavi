// @vitest-environment jsdom
import { File } from 'node:buffer';
import { afterEach, expect, it, vi } from 'vitest';
import openRally from '../Documentation/openrally/route2.gpx?raw';
import { importRoadbook } from './import';
import { MAX_OPEN_RALLY_BYTES } from './model';
import { repository, routing } from './services';
import { saveOpenRally } from './export';
import * as files from './files';
import i18n from './ui/i18n';
import {
  createLocalProject,
  exportRoadbook,
  fetchBrouterRoute,
  listLocalProjects,
  updateLocalProjectSummary,
} from './ui/services/localProjects';
import {
  planningTemplate,
  planningOptions,
  processGPXFile,
} from './ui/utils/gpxParser';

vi.mock('./services', () => ({
  repository: { save: vi.fn(), list: vi.fn() },
  routing: { route: vi.fn() },
}));
vi.mock('./export', () => ({ saveOpenRally: vi.fn() }));

const plain =
  '<gpx><trk><trkseg><trkpt lat="47" lon="11"/><trkpt lat="48" lon="12"/></trkseg></trk></gpx>';
const gpx = (xml: string) =>
  new File([xml], 'demo.gpx') as unknown as globalThis.File;

afterEach(() => {
  vi.restoreAllMocks();
  vi.clearAllMocks();
});

it('confirms the entry count, title and track before saving a new roadbook', async () => {
  vi.spyOn(files, 'openRoadbookFile').mockResolvedValue(openRally);
  const confirm = vi.spyOn(window, 'confirm').mockReturnValue(false);
  expect(await importRoadbook()).toBeNull();
  expect(repository.save).not.toHaveBeenCalled();
  confirm.mockReturnValue(true);
  await importRoadbook();
  const [[project]] = vi.mocked(repository.save).mock.calls;
  const message = confirm.mock.calls[0][0];
  expect(message).toContain(
    i18n.t('import.openRallySummary', {
      name: project.name,
      count: project.entries.length,
    })
  );
  expect(message).toContain(i18n.t('import.withTrack'));
  for (const warning of project.openRally!.warnings)
    expect(message).toContain(warning);
  expect(project.openRally!.original).toBe(openRally);
  vi.mocked(repository.list).mockResolvedValue([project]);
  const [route] = await listLocalProjects();
  expect(route.isOpenRally).toBe(true);
  expect(route.distance_m).toBe(1890);
  await exportRoadbook({ routeId: route.id, exportType: 'openrally' });
  await exportRoadbook({ routeId: route.id, exportType: 'openrally-original' });
  await exportRoadbook({
    routeId: route.id,
    exportType: 'openrally',
    includeTrack: false,
  });
  expect(saveOpenRally).toHaveBeenNthCalledWith(1, project, false, true);
  expect(saveOpenRally).toHaveBeenNthCalledWith(2, project, true, true);
  expect(saveOpenRally).toHaveBeenNthCalledWith(3, project, false, false);
  expect(routing.route).not.toHaveBeenCalled();
});

it('opens roadbooks without a track without calculating one', async () => {
  vi.spyOn(files, 'openRoadbookFile').mockResolvedValue(
    openRally.replace(/<trk>[\s\S]*?<\/trk>/, '')
  );
  const confirm = vi.spyOn(window, 'confirm').mockReturnValue(true);
  await importRoadbook();
  expect(confirm.mock.calls[0][0]).toContain(i18n.t('import.noTrack'));
  const [[project]] = vi.mocked(repository.save).mock.calls;
  vi.mocked(repository.list).mockResolvedValue([project]);
  const [route] = await listLocalProjects();
  expect(route.distance_m).toBe(1890);
  expect(route.cached_brouterTrack_data).toBeNull();
  expect(routing.route).not.toHaveBeenCalled();
});

it('preserves imported entries on rename and only uses the track in a fresh planning copy', async () => {
  vi.spyOn(files, 'openRoadbookFile').mockResolvedValue(openRally);
  vi.spyOn(window, 'confirm').mockReturnValue(true);
  await importRoadbook();
  const [[project]] = vi.mocked(repository.save).mock.calls;
  vi.mocked(repository.list).mockResolvedValue([project]);
  await expect(
    fetchBrouterRoute({ routeId: project.id, points: [], profile: 'car' })
  ).rejects.toThrow(i18n.t('errors.openRallyReadOnly'));
  await expect(
    updateLocalProjectSummary(project.id, { waypoints: [] })
  ).rejects.toThrow(i18n.t('errors.openRallyReadOnly'));
  await expect(
    updateLocalProjectSummary(project.id, { name: 'a'.repeat(301) })
  ).rejects.toThrow(i18n.t('errors.openRallyName'));
  expect(routing.route).not.toHaveBeenCalled();
  expect(repository.save).toHaveBeenCalledTimes(1);
  const route = await updateLocalProjectSummary(project.id, {
    name: 'Renamed',
  });
  expect(repository.save).toHaveBeenLastCalledWith({
    ...project,
    name: 'Renamed',
    revision: project.revision + 1,
    updatedAt: expect.any(String),
  });
  const { waypoints } = planningTemplate(
    route.cached_brouterTrack_data!,
    planningOptions
  );
  expect(waypoints.length).toBeGreaterThanOrEqual(2);
  const copy = await createLocalProject({
    name: 'Copy',
    profile: 'car',
    waypoints,
  });
  expect(copy.id).not.toBe(project.id);
  expect(copy.isOpenRally).toBe(false);
  expect(copy.total_turns).toBe(0);
  expect(copy.cached_brouterTrack_data).toBeNull();
});

it('keeps ordinary GPX in the planner, OpenRally in the library and RN2 available', async () => {
  const pick = vi.spyOn(files, 'openRoadbookFile').mockResolvedValue(plain);
  const confirm = vi.spyOn(window, 'confirm').mockReturnValue(true);
  await expect(importRoadbook()).rejects.toThrow(i18n.t('errors.plainGpx'));
  await expect(processGPXFile(gpx(openRally))).rejects.toThrow(
    i18n.t('errors.openRallyInPlanner')
  );
  expect((await processGPXFile(gpx(plain))).waypoints).toEqual([
    { lat: 47, lon: 11 },
    { lat: 48, lon: 12 },
  ]);
  expect(confirm).not.toHaveBeenCalled();
  expect(repository.save).not.toHaveBeenCalled();
  pick.mockResolvedValue(
    JSON.stringify({
      route: {
        version: 4,
        name: 'Test',
        waypoints: [
          { waypointid: 1, lat: 47, lon: 11, show: true },
          { waypointid: 2, lat: 48, lon: 12, show: true },
        ],
      },
    })
  );
  await importRoadbook();
  expect(confirm).toHaveBeenCalledWith(i18n.t('import.confirm'));
  expect(repository.save).toHaveBeenCalledWith(
    expect.objectContaining({ rn2Original: expect.any(Object) })
  );
});

it('lets the browser choose RN2 and GPX and returns cancellation without importing', async () => {
  const opening = files.openRoadbookFile();
  const chooser = document.querySelector<HTMLInputElement>('input[type=file]')!;
  expect(chooser.accept).toBe('.rn2,.gpx');
  chooser.dispatchEvent(new Event('cancel'));
  expect(await opening).toBeNull();
  expect(chooser.isConnected).toBe(false);

  const reading = files.openRoadbookFile();
  const selected =
    document.querySelector<HTMLInputElement>('input[type=file]')!;
  Object.defineProperty(selected, 'files', { value: [gpx(openRally)] });
  selected.dispatchEvent(new Event('change'));
  expect(await reading).toBe(openRally);
  expect(selected.isConnected).toBe(false);
});

it('bounds GPX uploads before reading the file', async () => {
  const file = gpx('');
  Object.defineProperty(file, 'size', { value: MAX_OPEN_RALLY_BYTES + 1 });
  const read = vi.spyOn(file, 'text');
  await expect(files.readGpxFile(file)).rejects.toThrow(
    i18n.t('openRally:large')
  );
  expect(read).not.toHaveBeenCalled();
});
