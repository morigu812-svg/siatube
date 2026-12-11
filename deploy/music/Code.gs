function doGet() {
  const url = 'https://raw.githubusercontent.com/morigu812-svg/siatube/refs/heads/main/dist/kazutube-music-full.html.txt?refresh=' + Date.now();

  try {
    const response = UrlFetchApp.fetch(url, {
      muteHttpExceptions: true,
      followRedirects: true
    });

    if (response.getResponseCode() !== 200) {
      throw new Error('GitHub HTTP ' + response.getResponseCode());
    }

    const html = response.getContentText('UTF-8');
    if (!/<html\b[^>]*\bdata-kazu-edition="music"/i.test(html) ||
        !/<\/html\s*>/i.test(html)) {
      throw new Error('Invalid Music build');
    }

    return HtmlService.createHtmlOutput(html)
      .setTitle('KazuTubeMusic')
      .addMetaTag('viewport', 'width=device-width, initial-scale=1')
      .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
  } catch (error) {
    console.error(error);
    return HtmlService.createHtmlOutput(
      '<h2>KazuTubeMusic</h2><p>読み込みに失敗しました。ページを再読み込みしてください。</p>'
    ).setTitle('KazuTubeMusic').setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
  }
}
