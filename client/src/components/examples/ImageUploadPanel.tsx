import ImageUploadPanel from '../ImageUploadPanel';

export default function ImageUploadPanelExample() {
  return (
    <div className="p-6">
      <ImageUploadPanel onUpload={(file) => console.log('Uploaded:', file.name)} />
    </div>
  );
}
