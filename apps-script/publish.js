/**
 * PGP Website — Publish trigger for Google Apps Script
 *
 * Setup:
 * 1. Open the content Google Sheet
 * 2. Extensions → Apps Script
 * 3. Paste this code into Code.gs
 * 4. Add script properties (Project Settings → Script Properties):
 *    - GITHUB_TOKEN: a fine-grained personal access token with
 *      Contents:read and Actions:write on the pgp-website repo
 *    - GITHUB_REPO: "owner/pgp-website" (e.g. "labeldekho/pgp-website")
 * 5. Save and run onOpen() once to authorize
 * 6. The "🌐 Website" menu appears in the Sheet menu bar
 *
 * Security notes:
 * - The token is stored in Script Properties, not visible to Sheet editors
 * - Only the script owner (admin) can see or change the token
 * - Sheet editors can trigger a publish but cannot access the token
 */

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('🌐 Website')
    .addItem('Publish now', 'publishWebsite')
    .addItem('View publish log', 'openPublishLog')
    .addToUi();
}

function publishWebsite() {
  var ui = SpreadsheetApp.getUi();
  var props = PropertiesService.getScriptProperties();
  var token = props.getProperty('GITHUB_TOKEN');
  var repo = props.getProperty('GITHUB_REPO');

  if (!token || !repo) {
    ui.alert(
      'Setup needed',
      'GITHUB_TOKEN and GITHUB_REPO must be set in Script Properties.\n' +
      'Ask the admin to configure this.',
      ui.ButtonSet.OK
    );
    return;
  }

  try {
    var url = 'https://api.github.com/repos/' + repo + '/dispatches';
    var response = UrlFetchApp.fetch(url, {
      method: 'post',
      contentType: 'application/json',
      headers: {
        'Authorization': 'Bearer ' + token,
        'Accept': 'application/vnd.github.v3+json',
        'X-GitHub-Api-Version': '2022-11-28',
      },
      payload: JSON.stringify({
        event_type: 'publish',
        client_payload: {
          triggered_by: Session.getActiveUser().getEmail() || 'unknown',
          timestamp: new Date().toISOString(),
        },
      }),
      muteHttpExceptions: true,
    });

    var code = response.getResponseCode();
    if (code === 204) {
      ui.alert(
        'Published!',
        'Website update started. It will be live in 2–3 minutes.\n\n' +
        'వెబ్‌సైట్ అప్‌డేట్ ప్రారంభమైంది. 2-3 నిమిషాల్లో లైవ్ అవుతుంది.',
        ui.ButtonSet.OK
      );
      logPublishRequest_('success');
    } else {
      var body = response.getContentText();
      ui.alert('Error', 'Publish failed (HTTP ' + code + '): ' + body, ui.ButtonSet.OK);
      logPublishRequest_('error: HTTP ' + code);
    }
  } catch (e) {
    ui.alert('Error', 'Publish failed: ' + e.message, ui.ButtonSet.OK);
    logPublishRequest_('error: ' + e.message);
  }
}

function openPublishLog() {
  var props = PropertiesService.getScriptProperties();
  var repo = props.getProperty('GITHUB_REPO');
  if (!repo) {
    SpreadsheetApp.getUi().alert('GITHUB_REPO not configured.');
    return;
  }
  var owner = repo.split('/')[0];
  var name = repo.split('/')[1];
  var url = 'https://github.com/' + repo + '/actions';
  var html = HtmlService.createHtmlOutput(
    '<p>View build history:</p>' +
    '<p><a href="' + url + '" target="_blank">' + url + '</a></p>' +
    '<p>Or check the build log on the live site:</p>' +
    '<p><a href="https://' + owner + '.github.io/' + name + '/build-log.json" target="_blank">build-log.json</a></p>'
  )
    .setWidth(400)
    .setHeight(200);
  SpreadsheetApp.getUi().showModalDialog(html, 'Publish Log');
}

function logPublishRequest_(status) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('publish_log');
  if (!sheet) {
    sheet = SpreadsheetApp.getActiveSpreadsheet().insertSheet('publish_log');
    sheet.appendRow(['Timestamp', 'User', 'Status']);
    sheet.getRange('1:1').setFontWeight('bold');
  }
  sheet.appendRow([
    new Date().toISOString(),
    Session.getActiveUser().getEmail() || 'unknown',
    status,
  ]);
}
