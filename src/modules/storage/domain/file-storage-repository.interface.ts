import { FileResource } from './file-resource.entity';

export const FILE_STORAGE_REPOSITORY = 'FileStorageRepository';

export interface FileStorageRepositoryInterface {
	/** Guarda los metadatos de un archivo subido */
	saveFile(file: FileResource): Promise<FileResource>;

	/** Obtiene todos los archivos por ID de curso */
	findFilesByCourse(courseId: string): Promise<FileResource[]>;

	findByFilename(filename: string): Promise<FileResource | null>;

	findResourcesByCourse(courseId: string): Promise<FileResource[]>;

	/** Elimina un archivo por su ID (opcional para futuras limpiezas) */
	deleteFile(id: string): Promise<void>;
}
