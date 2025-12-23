export function validateFileSize(file, maxSizeMB = 5) {
    return !(file && file.size > maxSizeMB * 1024 * 1024);
}
