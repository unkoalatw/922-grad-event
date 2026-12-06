// Google Apps Script Web App for 922/GRAD
// Deploy as: Web app -> Execute as: Me -> Who has access: Anyone
// Target Google Drive Folder: https://drive.google.com/drive/folders/1GsG3Q6JpJxcvgEoXCiqNafz2mLF1bhn5

const FOLDER_ID = '1GsG3Q6JpJxcvgEoXCiqNafz2mLF1bhn5';

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const folder = DriveApp.getFolderById(FOLDER_ID);

    const bytes = Utilities.base64Decode(data.base64);
    const blob = Utilities.newBlob(
      bytes,
      data.mimeType || 'application/octet-stream',
      data.filename || ('922_' + (data.seat || 'XX') + '_upload')
    );

    const file = folder.createFile(blob);
    if (data.caption || data.seat || data.category) {
      file.setDescription(
        'Seat: ' + (data.seat || '') +
        ' | Category: ' + (data.category || '') +
        ' | Caption: ' + (data.caption || '')
      );
    }

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true, id: file.getId(), name: file.getName() }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
