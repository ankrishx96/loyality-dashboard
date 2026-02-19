export const downloadFile = (blobData: any, fileName: any) => {
  const url = window.URL.createObjectURL(new Blob([blobData]));
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", fileName);
  document.body.appendChild(link);
  link.click();
  link.remove();
};

export const downloadFileFromUrl = (url: string, fileName: any) => {
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", fileName);
  document.body.appendChild(link);
  link.click();
  link.remove();
};

export const getErrorFromApi = (
  res: any,
  defaultMessage = "Something went wrong!"
) => {
  if (typeof res === "string") {
    return res;
  }
  if (res?.response) {
    const error =
      res?.response?.data?.message ||
      res?.response?.data?.error?.message ||
      res?.response?.data?.error ||
      res?.response?.data?.errorMessage;
    if (error) return error;
  }

  if (res?.data) {
    const error = res?.data?.error?.message;
    if (error) return error;
  }
  return res?.message || defaultMessage;
};

export const renderDefault =
  (defaultValue = "-") =>
  (value: any) =>
    value ?? defaultValue;

export const formatNumber = (number: number) => {
  if (!number) return;

  return new Intl.NumberFormat("en-IN").format(number);
};

export const generateRandomString = (length: number) => {
  const array = new Uint8Array(length);
  window.crypto.getRandomValues(array);
  return Array.from(array, (byte) =>
    ("0" + (byte & 0xff).toString(16)).slice(-2)
  ).join("");
};
