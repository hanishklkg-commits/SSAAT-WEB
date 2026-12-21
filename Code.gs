
function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('SSAAT Website')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.DEFAULT);
}
