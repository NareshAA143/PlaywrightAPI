export const stringFormat = (str: string, ...args: (string | number)[]): string => {
  return str.replace(/{(\d+)}/g, (match, index) => {
    const value = args[Number(index)];
    return value !== undefined ? value.toString() : "";
  });
};
