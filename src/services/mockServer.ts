export const signPdf = (file: File): Promise<File> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const signedFile = new File([file], "signed_" + file.name, {
        type: "application/pdf",
      });

      resolve(signedFile);
    }, 2000);
  });
};