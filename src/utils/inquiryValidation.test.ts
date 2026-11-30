import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatInquiryBrief,
  INITIAL_INQUIRY_FORM,
  validateInquiryForm,
  type InquiryFormData,
} from './inquiryValidation';

test('validateInquiryForm rejects empty form with explicit field errors', () => {
  const result = validateInquiryForm(INITIAL_INQUIRY_FORM);
  assert.equal(result.isValid, false);
  assert.ok(result.errors.name);
  assert.ok(result.errors.email);
  assert.ok(result.errors.company);
  assert.ok(result.errors.position);
  assert.ok(result.errors.sector);
  assert.ok(result.errors.challenge);
});

test('validateInquiryForm rejects invalid email format', () => {
  const data: InquiryFormData = {
    name: 'Elena Rostova',
    email: 'not-an-email',
    company: 'Midwest Precision Inc.',
    position: 'COO',
    sector: 'Precision Machining & Metal Fabrication',
    challenge: 'Disconnected departmental workflows',
    context: '',
  };

  const result = validateInquiryForm(data);
  assert.equal(result.isValid, false);
  assert.ok(result.errors.email);
  assert.equal(result.errors.name, undefined);
});

test('validateInquiryForm passes for complete valid executive inquiry', () => {
  const data: InquiryFormData = {
    name: 'David Vance',
    email: 'dvance@vanceindustrial.com',
    company: 'Vance Industrial Systems',
    position: 'VP of Operations',
    sector: 'Industrial Equipment & Machinery',
    challenge: 'Workflow bottlenecks & capacity drift',
    context: 'Looking to audit our scheduling-to-procurement handoff.',
  };

  const result = validateInquiryForm(data);
  assert.equal(result.isValid, true);
  assert.deepEqual(result.errors, {});

  const summary = formatInquiryBrief(data);
  assert.match(summary, /Vance Industrial Systems/);
  assert.match(summary, /VP of Operations/);
});
