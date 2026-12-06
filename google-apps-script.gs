// Google Apps Script Web App for 922/GRAD (Raw Binary Upload — Zero Base64, Zero Compression)
// Deploy as: Web app -> Execute as: Me -> Who has access: Anyone
// Target Google Drive Folder: https://drive.google.com/drive/folders/1GsG3Q6JpJxcvgEoXCiqNafz2mLF1bhn5

const FOLDER_ID = '1GsG3Q6JpJxcvgEoXCiqNafz2mLF1bhn5';

function doPost(e) {
  try {
    const folder = DriveApp.getFolderById(FOLDER_ID);
    const params = e.parameter || {};
    const filename = params.filename || ('922_' + (params.seat || 'XX') + '_upload');
    const mimeType = params.mimeType || (e.postData && e.postData.type) || 'application/octet-stream';

    const bytes = e.postData.getBytes();
    const blob = Utilities.newBlob(bytes, mimeType, filename);
    const file = folder.createFile(blob);

    if (params.caption || params.seat || params.category) {
      file.setDescription(
        'Seat: ' + (params.seat || '') +
        ' | Category: ' + (params.category || '') +
        ' | Caption: ' + (params.caption || '')
      );
    }

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true, id: file.getId(), name: file.getName(), size: file.getSize() }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
