import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildOrderMessage,
  buildPrescriptionMessage,
  buildProductInquiryMessage,
  buildWhatsAppUrl,
  getOrderWhatsAppTarget,
  validateOrderParams,
} from './whatsapp';
import { PHARMACY_INFO } from '../data/pharmacy';

test('buildWhatsAppUrl targets exact official digits with encoded message', () => {
  const url = buildWhatsAppUrl(PHARMACY_INFO.whatsappMainDigits, 'Olá JOYFARMA');
  assert.equal(url, 'https://wa.me/244939220382?text=Ol%C3%A1%20JOYFARMA');
});

test('validateOrderParams rejects empty item lists', () => {
  assert.equal(
    validateOrderParams({
      lang: 'pt',
      mode: 'pickup',
      items: [],
    }),
    'EMPTY_LIST'
  );
});

test('validateOrderParams requires address only for home delivery', () => {
  const sampleItems = [{ id: '1', name: 'Vitamina C', quantity: 2 }];

  assert.equal(
    validateOrderParams({
      lang: 'pt',
      mode: 'delivery',
      items: sampleItems,
      address: '   ',
    }),
    'MISSING_ADDRESS'
  );

  assert.equal(
    validateOrderParams({
      lang: 'pt',
      mode: 'delivery',
      items: sampleItems,
      address: 'Camama, Rua Direita',
    }),
    null
  );

  assert.equal(
    validateOrderParams({
      lang: 'pt',
      mode: 'pickup',
      items: sampleItems,
    }),
    null
  );
});

test('home delivery order message includes items, quantities, free delivery, address, and zero prices', () => {
  const message = buildOrderMessage({
    lang: 'pt',
    mode: 'delivery',
    items: [
      { id: '1', name: 'Vitamina C 1000mg', quantity: 2 },
      { id: '2', name: 'Termómetro digital', quantity: 1 },
    ],
    address: 'Bairro 4 de Abril, Camama',
  });

  assert.match(message, /Olá JOYFARMA/);
  assert.match(message, /Vitamina C 1000mg \(Qtd: 2\)/);
  assert.match(message, /Termómetro digital \(Qtd: 1\)/);
  assert.match(message, /Entrega gratuita ao domicílio/);
  assert.match(message, /Endereço de entrega: Bairro 4 de Abril, Camama/);
  assert.doesNotMatch(message, /Kz|AOA|subtotal|total:/i);
  assert.equal(getOrderWhatsAppTarget('delivery'), '244923472000');
});

test('pharmacy pickup order message omits address and prices completely', () => {
  const message = buildOrderMessage({
    lang: 'pt',
    mode: 'pickup',
    items: [{ id: '1', name: 'Protetor Solar FPS 50', quantity: 1 }],
    address: 'Should Not Appear',
  });

  assert.match(message, /Olá JOYFARMA/);
  assert.match(message, /Protetor Solar FPS 50 \(Qtd: 1\)/);
  assert.match(message, /Levantamento na farmácia/);
  assert.doesNotMatch(message, /Should Not Appear/);
  assert.doesNotMatch(message, /Endereço/);
  assert.doesNotMatch(message, /Kz|AOA|subtotal|total:/i);
  assert.equal(getOrderWhatsAppTarget('pickup'), '244939220382');
});

test('prescription and product inquiry messages include requested details', () => {
  const rxMsg = buildPrescriptionMessage('pt', 'Receita pediátrica');
  assert.match(rxMsg, /receita médica/);
  assert.match(rxMsg, /Receita pediátrica/);

  const prodMsg = buildProductInquiryMessage('en', 'Vitamins');
  assert.match(prodMsg, /Vitamins/);
});
