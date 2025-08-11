import { S3Client, GetObjectCommand } from "@aws-sdk/client-s3";
import { Readable } from "stream";


export const downloadAudioFromLocal = async (filePath: string): Promise<string> => {

    try {
        return new Promise<string>((resolve, reject) => {
            resolve("File Downloaded SuccessFully,Transcribed text");
        });
    } catch (error) {
        console.error("Error downloading from local:", error);
        throw error;
    }
};

export const downloadAudioFromS3 = async (bucketName: string, key: string): Promise<Readable> => {
  const s3Client = new S3Client({ region: "your-region" }); // TODO: Replace with your AWS region
  const command = new GetObjectCommand({
    Bucket: bucketName,
    Key: key,
  });

  try {
    const { Body } = await s3Client.send(command);
    if (Body instanceof Readable) {
      return Body;
    } else {
      throw new Error("Failed to download audio from S3: Body is not a readable stream.");
    }
  } catch (error) {
    console.error("Error downloading from S3:", error);
    throw error;
  }
};
