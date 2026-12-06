(function () {
  'use strict';

  var config = window.WORTHSY_SUPABASE_CONFIG || {};
  var endpoint = String(config.url || '').replace(/\/$/, '') + '/functions/v1/worthsy-form-submit';
  var apiKey = String(config.anonKey || '');

  document.querySelectorAll('[data-sheet-form]').forEach(function (form) {
    var status = form.querySelector('[data-form-status]');
    var button = form.querySelector('button[type="submit"]');
    var originalButtonText = button ? button.textContent : '';

    form.addEventListener('submit', async function (event) {
      event.preventDefault();
      if (!config.url || !apiKey) {
        if (status) status.textContent = 'The secure form service is temporarily unavailable. Please try again later.';
        return;
      }

      var fields = {};
      new FormData(form).forEach(function (value, key) {
        fields[key] = String(value);
      });

      var formType = String(fields.form_type || form.getAttribute('data-sheet-form') || '').toLowerCase();
      if (formType !== 'career' && formType !== 'inquiry') {
        if (status) status.textContent = 'This form could not be identified. Please refresh and try again.';
        return;
      }

      if (button) {
        button.disabled = true;
        button.textContent = 'SENDING…';
      }
      if (status) status.textContent = 'Sending securely…';

      try {
        var response = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'apikey': apiKey
          },
          body: JSON.stringify({ form_type: formType, fields: fields })
        });
        var result = await response.json().catch(function () { return {}; });
        if (!response.ok || !result.ok) {
          throw new Error(result.error || 'Submission failed. Please try again.');
        }

        form.reset();
        if (status) {
          status.textContent = result.sheets_synced
            ? 'Thank you! Your submission has been received successfully.'
            : 'Thank you! Your submission has been saved securely. Spreadsheet delivery is awaiting configuration.';
        }
      } catch (error) {
        if (status) status.textContent = error && error.message
          ? error.message
          : 'We could not send your submission. Please try again.';
      } finally {
        if (button) {
          button.disabled = false;
          button.textContent = originalButtonText;
        }
      }
    });
  });
})();
