import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { safeExternalHref, isMeaningfulProfileUrl } from './urlSafety.js';

describe('safeExternalHref', () => {
  it('allows https, http, mailto, and safe relative paths', () => {
    assert.equal(safeExternalHref('https://example.com/register'), 'https://example.com/register');
    assert.equal(safeExternalHref('http://example.com/info'), 'http://example.com/info');
    assert.equal(safeExternalHref('mailto:itsa@slrtce.in'), 'mailto:itsa@slrtce.in');
    assert.equal(safeExternalHref('/meta-summit'), '/meta-summit');
    assert.equal(safeExternalHref('  https://example.com/page  '), 'https://example.com/page');
  });

  it('rejects unsafe schemes, protocol-relative URLs, and invalid input', () => {
    assert.equal(safeExternalHref('javascript:alert(1)'), null);
    assert.equal(safeExternalHref('JAVASCRIPT:alert(1)'), null);
    assert.equal(safeExternalHref('data:text/html,<script>alert(1)</script>'), null);
    assert.equal(safeExternalHref('vbscript:msgbox(1)'), null);
    assert.equal(safeExternalHref('//evil.example/phish'), null);
    assert.equal(safeExternalHref('/\\evil.example'), null);
    assert.equal(safeExternalHref('https://example.com/\nfoo'), null);
    assert.equal(safeExternalHref(''), null);
    assert.equal(safeExternalHref('   '), null);
    assert.equal(safeExternalHref(null), null);
    assert.equal(safeExternalHref(undefined), null);
  });
});

describe('isMeaningfulProfileUrl', () => {
  it('accepts specific http/https profile URLs', () => {
    assert.equal(
      isMeaningfulProfileUrl('https://github.com/octocat'),
      'https://github.com/octocat'
    );
    assert.equal(
      isMeaningfulProfileUrl('https://www.linkedin.com/in/example-user'),
      'https://www.linkedin.com/in/example-user'
    );
  });

  it('rejects bare roots, placeholders, mailto, relative paths, and unsafe schemes', () => {
    assert.equal(isMeaningfulProfileUrl('https://linkedin.com'), null);
    assert.equal(isMeaningfulProfileUrl('https://www.linkedin.com/'), null);
    assert.equal(isMeaningfulProfileUrl('https://github.com'), null);
    assert.equal(isMeaningfulProfileUrl('https://github.com/unknown-here-now'), null);
    assert.equal(isMeaningfulProfileUrl('mailto:user@example.com'), null);
    assert.equal(isMeaningfulProfileUrl('/team'), null);
    assert.equal(isMeaningfulProfileUrl('javascript:alert(1)'), null);
  });
});
