import * as ImagePicker from 'expo-image-picker';
import { ImageManipulator, SaveFormat } from 'expo-image-manipulator';
import { validAvatar } from './validation';

// Gọi trực tiếp từ onPress để trình duyệt cho phép mở bộ chọn ảnh.
export function openImageLibrary() {
  return ImagePicker.launchImageLibraryAsync({
    mediaTypes: ['images'],
    allowsEditing: false,
    quality: 1,
  });
}

export async function prepareAvatar(asset) {
  if (!asset?.uri) throw new Error('No image');
  const context = ImageManipulator.manipulate(asset.uri);
  // Giữ tỉ lệ ảnh, thu cạnh dài xuống 320 px.
  context.resize(asset.height > asset.width ? { height: 320 } : { width: 320 });
  const rendered = await context.renderAsync();
  const output = await rendered.saveAsync({ format: SaveFormat.JPEG, compress: 0.7, base64: true });
  const data = 'data:image/jpeg;base64,' + (output.base64 || '');
  if (!validAvatar(data)) throw new Error('Image too large or unsupported');
  return data;
}