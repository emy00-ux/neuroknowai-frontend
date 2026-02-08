export type UploadStatus = "uploading" | "processing" | "completed" | "failed";

export interface UploadResult {
  upload_id: string;
  status: UploadStatus;
}

export interface StatusResult {
  status: UploadStatus;
  progress: number;
  entities_found: number;
}

function randomFail(rate: number) {
  return Math.random() < rate;
}

export function uploadDocuments(files: File[]): Promise<UploadResult> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (randomFail(0.05)) {
        reject(new Error("Network error during upload"));
        return;
      }

      resolve({
        upload_id: "up_" + Date.now(),
        status: "uploading"
      });
    }, 1200);
  });
}

export function checkStatus(): Promise<StatusResult> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (randomFail(0.02)) {
        reject(new Error("Processing failed"));
        return;
      }

      const progress = Math.floor(Math.random() * 40) + 60;

      resolve({
        status: progress >= 100 ? "completed" : "processing",
        progress,
        entities_found: Math.floor(Math.random() * 50)
      });
    }, 1500);
  });
}

export function getResults() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        document_id: "doc_" + Date.now(),
        confidence_score: 0.94,
        entities: [
          { text: "John Doe", type: "PERSON" },
          { text: "$1200", type: "AMOUNT" }
        ]
      });
    }, 1000);
  });
}
