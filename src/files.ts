import { isTauri } from '@tauri-apps/api/core';
import i18n from './ui/i18n';
import { MAX_OPEN_RALLY_BYTES } from './model';
import {
  confirm,
  open,
  save,
  type DialogFilter,
} from '@tauri-apps/plugin-dialog';
import { readTextFile, writeFile, writeTextFile } from '@tauri-apps/plugin-fs';

export async function confirmAction(
  message: string,
  options: { title: string; okLabel: string; cancelLabel: string }
): Promise<boolean> {
  return isTauri() ? confirm(message, options) : window.confirm(message);
}

export async function readGpxFile(file: File): Promise<string> {
  if (file.size > MAX_OPEN_RALLY_BYTES)
    throw new Error(i18n.t('openRally:large'));
  return file.text();
}

export async function openRoadbookFile(): Promise<string | null> {
  if (isTauri()) {
    const path = await open({
      multiple: false,
      directory: false,
      filters: [
        { name: 'Rally Navigator / OpenRally', extensions: ['rn2', 'gpx'] },
      ],
    });
    return path ? readTextFile(path) : null;
  }
  return new Promise((resolve, reject) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.rn2,.gpx';
    input.hidden = true;
    input.oncancel = () => {
      input.remove();
      resolve(null);
    };
    input.onchange = () => {
      const file = input.files?.[0];
      input.remove();
      if (!file) return resolve(null);
      const content = /\.gpx$/i.test(file.name)
        ? readGpxFile(file)
        : file.text();
      content.then(resolve, reject);
    };
    document.body.append(input);
    input.click();
  });
}

export async function saveFile(
  defaultPath: string,
  filters: DialogFilter[],
  content: () => Promise<string | Uint8Array>
): Promise<boolean> {
  const path = isTauri() ? await save({ defaultPath, filters }) : defaultPath;
  if (!path) return false;
  const data = await content();
  if (isTauri()) {
    if (typeof data === 'string') await writeTextFile(path, data);
    else await writeFile(path, data);
  } else {
    const blob = new Blob(
      [typeof data === 'string' ? data : new Uint8Array(data)],
      {
        type: defaultPath.endsWith('.pdf')
          ? 'application/pdf'
          : defaultPath.endsWith('.gpx')
            ? 'application/gpx+xml'
            : 'application/octet-stream',
      }
    );
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = defaultPath.replace(/[\\/:*?"<>|]/g, '-');
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  }
  return true;
}
