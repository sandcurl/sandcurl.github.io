export const baseName = (path) => path.split('/').pop();

export const parentFolder = (path) => path.split('/').slice(0, -1).join('/');

export const joinPath = (folder, name) => (folder ? `${folder}/${name}` : name);

export const isInside = (path, folder) => path === folder || path.startsWith(`${folder}/`);

export function ancestorFolders(path) {
  const names = path.split('/').slice(0, -1);

  return names.map((_, index) => names.slice(0, index + 1).join('/'));
}

export function folderContents(paths, folder) {
  const prefix = folder && `${folder}/`;

  const relativePaths = paths
    .filter((path) => path.startsWith(prefix))
    .map((path) => path.slice(prefix.length));

  const folderNames = relativePaths
    .filter((path) => path.includes('/'))
    .map((path) => path.split('/')[0]);

  const fileNames = relativePaths.filter((path) => path && !path.includes('/'));

  return {
    folders: [...new Set(folderNames)].sort(),
    files: fileNames,
  };
}
