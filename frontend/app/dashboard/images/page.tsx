import ImageGenerator from "../../../components/ImageGenerator";
import ImagePreview from "../../../components/ImagePreview";

export default function ImagesPage() {
  return (
    <div className="grid gap-8 xl:grid-cols-2">
      <ImageGenerator />
      <ImagePreview />
    </div>
  );
}