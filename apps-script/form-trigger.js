/**
 * PGP Website — Form-based publish trigger
 *
 * Alternative to the Sheet menu: a standalone Google Form that editors
 * can bookmark on their phone. When they submit it, this trigger fires
 * and dispatches a GitHub Actions build.
 *
 * Setup:
 * 1. Create a Google Form with a single field: "Confirm publish" (checkbox)
 * 2. Create a standalone Apps Script project (not bound to the Sheet)
 * 3. Paste this code
 * 4. Set script properties: GITHUB_TOKEN, GITHUB_REPO, FORM_ID
 * 5. Add an installable trigger:
 *    Triggers → Add → onFormSubmit → From Form → On form submit
 * 6. Share the Form link with editors (they only need responder access)
 *
 * This keeps the GitHub token in an admin-only script project,
 * completely separate from the Sheet editors can access.
 */

function onFormSubmit(e) {
  var props = PropertiesService.getScriptProperties();
  var token = props.getProperty('GITHUB_TOKEN');
  var repo = props.getProperty('GITHUB_REPO');

  if (!token || !repo) {
    console.error('GITHUB_TOKEN or GITHUB_REPO not set');
    return;
  }

  var email = 'unknown';
  try {
    email = e.response.getRespondentEmail() || Session.getActiveUser().getEmail() || 'unknown';
  } catch (_) {}

  var url = 'https://api.github.com/repos/' + repo + '/dispatches';

  try {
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
          triggered_by: email,
          source: 'form',
          timestamp: new Date().toISOString(),
        },
      }),
      muteHttpExceptions: true,
    });

    var code = response.getResponseCode();
    if (code === 204) {
      console.log('Publish dispatched by ' + email);
    } else {
      console.error('Dispatch failed: HTTP ' + code + ' — ' + response.getContentText());
    }
  } catch (err) {
    console.error('Dispatch error: ' + err.message);
  }
}
