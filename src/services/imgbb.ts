export type ImgbbResponse = {
  data?: {
    id: string;
    title: string | null;
    url_viewer: string;
    url: string;
    display_url: string;
    size: number;
    time: number;
    expiration: number;
    image: {
      filename: string;
      name: string;
      mime: string;
      extension: string;
      url: string;
    };
    thumb: {
      filename: string;
      name: string;
      mime: string;
      extension: string;
      url: string;
    };
    medium?: {
      filename: string;
      name: string;
      mime: string;
      extension: string;
      url: string;
    };
    delete_url: string;
  };
  success?: boolean;
  status?: number;
  error?: { message?: string };
};

export async function uploadToImgbb(file: File): Promise<string> {
  const formData = new FormData();
  formData.append('image', file);

  const res = await fetch(
    `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_IMGBB_API_KEY}`,
    {
      method: 'POST',
      body: formData,
    }
  );

  if (!res.ok) {
    throw new Error('Upload failed');
  }

  const data = await res.json();

  return data.data.image.url as string;
}
