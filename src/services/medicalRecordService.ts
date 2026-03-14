
import { supabase } from "@/integrations/supabase/client";

export interface FileItem {
  id: string;
  name: string;
  type: string;
  size: string;
  uploadDate: string;
  url: string;
  category: 'prescription' | 'report' | 'other';
  folderId: string | null;
}

export interface FolderItem {
  id: string;
  name: string;
  createdDate: string;
}

const STORAGE_BUCKET = 'medical_records';

export const medicalRecordService = {
  // Folders
  async getFolders(): Promise<FolderItem[]> {
    try {
      const { data, error } = await (supabase as any)
        .from('folders')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        if (error.code === 'PGRST116' || error.message.includes('not found')) {
          // Fallback to localStorage if table doesn't exist
          const local = localStorage.getItem('aicare_folders');
          return local ? JSON.parse(local) : [];
        }
        throw error;
      }

      return data.map(f => ({
        id: f.id,
        name: f.name,
        createdDate: f.created_at
      }));
    } catch (e) {
      console.error("Error fetching folders:", e);
      const local = localStorage.getItem('aicare_folders');
      return local ? JSON.parse(local) : [];
    }
  },

  async createFolder(name: string): Promise<FolderItem> {
    const newFolder: FolderItem = {
      id: `folder-${Date.now()}`,
      name,
      createdDate: new Date().toISOString()
    };

    try {
      const { data, error } = await (supabase as any)
        .from('folders')
        .insert({ name })
        .select()
        .single();

      if (error) throw error;
      
      return {
        id: data.id,
        name: data.name,
        createdDate: data.created_at
      };
    } catch (e) {
      console.warn("Falling back to localStorage for folder creation");
      const local = await this.getFolders();
      localStorage.setItem('aicare_folders', JSON.stringify([...local, newFolder]));
      return newFolder;
    }
  },

  async deleteFolder(id: string): Promise<void> {
    try {
      const { error } = await (supabase as any)
        .from('folders')
        .delete()
        .eq('id', id);

      if (error) throw error;
    } catch (e) {
      const local = await this.getFolders();
      localStorage.setItem('aicare_folders', JSON.stringify(local.filter(f => f.id !== id)));
    }
  },

  // Files
  async getFiles(): Promise<FileItem[]> {
    try {
      const { data, error } = await (supabase as any)
        .from('medical_records')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        if (error.code === 'PGRST116' || error.message.includes('not found')) {
          const local = localStorage.getItem('aicare_files');
          return local ? JSON.parse(local) : [];
        }
        throw error;
      }

      return data.map(f => ({
        id: f.id,
        name: f.name,
        type: f.type,
        size: f.size,
        uploadDate: f.created_at,
        url: f.url,
        category: f.category,
        folderId: f.folder_id
      }));
    } catch (e) {
      console.error("Error fetching files:", e);
      const local = localStorage.getItem('aicare_files');
      return local ? JSON.parse(local) : [];
    }
  },

  async uploadFile(file: File, category: 'prescription' | 'report' | 'other', folderId: string | null): Promise<FileItem> {
    const fileName = `${Date.now()}_${file.name}`;
    const filePath = `records/${fileName}`;

    try {
      // 1. Upload to Storage
      const { data: storageData, error: storageError } = await supabase.storage
        .from(STORAGE_BUCKET)
        .upload(filePath, file);

      if (storageError) throw storageError;

      // 2. Get Public URL
      const { data: { publicUrl } } = supabase.storage
        .from(STORAGE_BUCKET)
        .getPublicUrl(filePath);

      // 3. Save metadata to DB
      const { data, error: dbError } = await (supabase as any)
        .from('medical_records')
        .insert({
          name: file.name,
          type: file.type,
          size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
          url: publicUrl,
          category,
          folder_id: folderId
        })
        .select()
        .single();

      if (dbError) throw dbError;

      return {
        id: data.id,
        name: data.name,
        type: data.type,
        size: data.size,
        uploadDate: data.created_at,
        url: data.url,
        category: data.category,
        folderId: data.folder_id
      };
    } catch (e) {
      console.warn("Falling back to localStorage for file upload");
      // For local fallback, we'll use a data URL for the "file" if it's small or just a placeholder
      const newFile: FileItem = {
        id: `file-${Date.now()}`,
        name: file.name,
        type: file.type,
        size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
        uploadDate: new Date().toISOString(),
        url: URL.createObjectURL(file), // Note: This URL is temporary and won't persist
        category,
        folderId
      };
      
      const local = await this.getFiles();
      localStorage.setItem('aicare_files', JSON.stringify([...local, newFile]));
      return newFile;
    }
  },

  async deleteFile(id: string): Promise<void> {
    try {
      // In a full implementation, we'd also delete from Storage
      const { error } = await (supabase as any)
        .from('medical_records')
        .delete()
        .eq('id', id);

      if (error) throw error;
    } catch (e) {
      const local = await this.getFiles();
      localStorage.setItem('aicare_files', JSON.stringify(local.filter(f => f.id !== id)));
    }
  }
};
