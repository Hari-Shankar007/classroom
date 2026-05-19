export type StoredFile = {
  key: string;
  url: string;
  contentType: string;
  size: number;
};

export interface StorageDriver {
  put(name: string, file: Blob): Promise<StoredFile>;
  url(key: string): Promise<string>;
}

export class LocalStorageDriver implements StorageDriver {
  async put(name: string, file: Blob): Promise<StoredFile> {
    const key = `${Date.now()}-${name.replace(/[^a-zA-Z0-9._-]/g, "-")}`;
    return {
      key,
      url: `/uploads/${key}`,
      contentType: file.type,
      size: file.size
    };
  }

  async url(key: string) {
    return `/uploads/${key}`;
  }
}

export const storage: StorageDriver = new LocalStorageDriver();
