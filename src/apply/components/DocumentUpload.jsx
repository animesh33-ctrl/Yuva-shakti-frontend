import { useState } from "react";

export default function DocumentUpload({
  documents,
  selectedFiles,
  errors,
  onFileSelect,
}) {
  const [focusedId, setFocusedId] = useState("");

  return (
    <div className="grid gap-6">
      {documents.map((document) => {
        const inputId = `file-${document.name}`;
        const selectedFile = selectedFiles?.[document.name];

        return (
          <div
            key={document.name}
            className="border-2 border-dashed border-[var(--border)] rounded-3xl p-6 md:p-8 bg-[var(--card-bg)]"
          >
            <input
              id={inputId}
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              onFocus={() => setFocusedId(inputId)}
              onBlur={() => setFocusedId("")}
              onChange={(e) => {
                const file = e.target.files?.[0];

                if (file) {
                  onFileSelect?.(document.name, file);
                }
              }}
              className="hidden"
            />

            <label htmlFor={inputId} className="cursor-pointer block">
              <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                <div>
                  <div className="text-xl font-bold text-[var(--heading)]">
                    {document.label}
                  </div>

                  <p className="text-[var(--text-secondary)] mt-2">
                    PDF, JPG, PNG allowed. Maximum size:{" "}
                    {document.maxSizeBytes / 1024 < 1024
                      ? `${document.maxSizeBytes / 1024} KB`
                      : `${document.maxSizeBytes / (1024 * 1024)} MB`}
                  </p>
                </div>

                <div className="text-sm font-semibold text-[#0F2345] bg-[#F5F7FA] px-4 py-2 rounded-full inline-flex items-center">
                  {selectedFile ? "Change file" : "Choose file"}
                </div>
              </div>

              <div
                className={`mt-5 rounded-2xl border px-4 py-3 text-sm ${focusedId === inputId ? "border-[#0F2345]" : "border-gray-200"}`}
              >
                {selectedFile ? selectedFile.name : "No file selected"}
              </div>

              {errors?.[document.name] ? (
                <p className="mt-3 text-sm font-medium text-red-500">
                  {errors[document.name]}
                </p>
              ) : null}
            </label>
          </div>
        );
      })}
    </div>
  );
}
