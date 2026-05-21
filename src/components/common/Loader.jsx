import Skeleton from "react-loading-skeleton";

import "react-loading-skeleton/dist/skeleton.css";

export default function Loader() {
  return (
    <div className="space-y-4">
      <Skeleton height={50} />

      <Skeleton height={50} />

      <Skeleton height={200} />
    </div>
  );
}
