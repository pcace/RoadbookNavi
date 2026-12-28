import i18n from './ui/i18n';
import { importOpenRally, isOpenRally } from './core/openrally';
import { confirmAction, openRoadbookFile } from './files';
import { importRn2 } from './rn2';
import { repository } from './services';

export async function importRoadbook(): Promise<string | null> {
  const text = await openRoadbookFile();
  if (text === null) return null;
  const xml = text.trimStart().startsWith('<');
  if (xml && !isOpenRally(text)) throw new Error(i18n.t('errors.plainGpx'));
  const project = xml ? importOpenRally(text) : importRn2(text);
  const message = project.openRally
    ? [
        i18n.t('import.openRallySummary', {
          name: project.name,
          count: project.entries.length,
        }),
        i18n.t(project.track ? 'import.withTrack' : 'import.noTrack'),
        ...project.openRally.warnings,
        i18n.t('import.checkBeforeRide'),
      ].join('\n')
    : i18n.t('import.confirm');
  const accepted = await confirmAction(message, {
    title: i18n.t(project.openRally ? 'import.openRallyTitle' : 'import.title'),
    okLabel: i18n.t('import.action'),
    cancelLabel: i18n.t('common.cancel'),
  });
  if (!accepted) return null;
  await repository.save(project);
  return i18n.t('import.success', {
    name: project.name,
    count: project.entries.length,
  });
}
