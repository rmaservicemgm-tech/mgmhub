(function () {
  const root = document.getElementById('mgm-poe-wrapper');
  if (!root) return;

  const devicesContainer = root.querySelector('#poeDevices');
  const errorMessage = root.querySelector('#poeError');
  const results = root.querySelector('#poeResults');
  const poeStandards = {
    af: { label: 'IEEE 802.3af (PoE)', maxW: 15.4 },
    at: { label: 'IEEE 802.3at (PoE+)', maxW: 30 },
    bt1: { label: 'IEEE 802.3bt (60 W)', maxW: 60 },
    bt2: { label: 'IEEE 802.3bt (90 W)', maxW: 90 },
    passive24: { label: 'Pasivo 24 V', maxW: 24 }
  };
  const presets = [
    { watts: 5, label: 'Cámara IP fija (5 W)' },
    { watts: 9, label: 'Cámara IR / audio (9 W)' },
    { watts: 12, label: 'Domo PTZ / domo (12 W)' },
    { watts: 25, label: 'PTZ / dispositivo high-power (25 W)' },
    { watts: 60, label: 'Antena / dispositivo BT (60 W)' }
  ];
  const cableLossFactors = {
    copper: 0.0018,
    cca: 0.0045
  };
  const switchTiers = [
    { maxLoadW: 58, maxPorts: 8, label: 'Switch 4/8 puertos (budget 65 W)' },
    { maxLoadW: 115, maxPorts: 16, label: 'Switch 8/16 puertos (budget 125 W)' },
    { maxLoadW: 235, maxPorts: 24, label: 'Switch 16/24 puertos (budget 250 W)' },
    { maxLoadW: 350, maxPorts: 48, label: 'Switch 24/48 puertos (budget 370 W+)' }
  ];
  let nextDeviceId = 1;

  function showError(message) {
    errorMessage.textContent = message;
    errorMessage.hidden = false;
    results.hidden = true;
  }

  function clearResults() {
    errorMessage.hidden = true;
    results.hidden = true;
  }

  function renderDeviceRow() {
    const id = nextDeviceId++;
    const presetOptions = presets.map(function (preset) {
      return '<option value="' + preset.watts + '"' + (preset.watts === 9 ? ' selected' : '')
        + '>' + preset.label + '</option>';
    }).join('');

    const row = document.createElement('article');
    row.className = 'poe-device';
    row.dataset.deviceId = String(id);
    row.innerHTML = `
      <div class="poe-device-header">
        <span class="poe-device-name"></span>
        <button type="button" class="poe-remove-button" data-remove-device="${id}" aria-label="Eliminar dispositivo PoE ${id}">
          <i class="fas fa-trash"></i> Eliminar
        </button>
      </div>
      <div class="poe-device-fields">
        <div class="poe-device-field">
          <label for="poeStandard-${id}">Estándar PoE</label>
          <select id="poeStandard-${id}" class="poe-standard">
            <option value="af">IEEE 802.3af (PoE)</option>
            <option value="at" selected>IEEE 802.3at (PoE+)</option>
            <option value="bt1">IEEE 802.3bt (60 W)</option>
            <option value="bt2">IEEE 802.3bt (90 W)</option>
            <option value="passive24">Pasivo 24 V (compatible)</option>
          </select>
        </div>
        <div class="poe-device-field">
          <label for="poePreset-${id}">Consumo típico</label>
          <select id="poePreset-${id}" class="poe-preset">${presetOptions}</select>
        </div>
        <div class="poe-device-field">
          <label for="poeCustom-${id}">Consumo manual (W)</label>
          <input id="poeCustom-${id}" class="poe-custom" type="number" min="0.1" step="0.1" placeholder="Opcional" inputmode="decimal">
        </div>
        <div class="poe-device-field">
          <label for="poeDistance-${id}">Distancia (m)</label>
          <input id="poeDistance-${id}" class="poe-distance" type="number" min="1" max="250" step="1" value="30" inputmode="numeric" required>
        </div>
        <div class="poe-device-field">
          <label for="poeCable-${id}">Tipo de cable</label>
          <select id="poeCable-${id}" class="poe-cable">
            <option value="copper">100 % cobre (recomendado)</option>
            <option value="cca">CCA (aleación)</option>
          </select>
        </div>
      </div>`;
    devicesContainer.appendChild(row);
    updateDeviceLabels();
    clearResults();
  }

  function updateDeviceLabels() {
    const rows = devicesContainer.querySelectorAll('.poe-device');
    rows.forEach(function (row, index) {
      const number = index + 1;
      row.querySelector('.poe-device-name').textContent = 'DISPOSITIVO PoE #' + number;
      const removeButton = row.querySelector('.poe-remove-button');
      removeButton.disabled = rows.length === 1;
      removeButton.setAttribute('aria-label', 'Eliminar dispositivo PoE ' + number);
    });
  }

  function getDevicesAndMargin() {
    const marginText = root.querySelector('#poeMargin').value.trim();
    const margin = marginText === '' ? NaN : Number(marginText);
    if (!Number.isFinite(margin) || margin < 0 || margin > 100) {
      throw new Error('El margen de seguridad debe estar entre 0 % y 100 %.');
    }

    const rows = Array.from(devicesContainer.querySelectorAll('.poe-device'));
    if (!rows.length) throw new Error('Agrega al menos un dispositivo para calcular la potencia.');

    const devices = rows.map(function (row, index) {
      const standardKey = row.querySelector('.poe-standard').value;
      const standard = poeStandards[standardKey];
      const customText = row.querySelector('.poe-custom').value.trim();
      const presetW = Number(row.querySelector('.poe-preset').value);
      const baseW = customText === '' ? presetW : Number(customText);
      const distanceText = row.querySelector('.poe-distance').value.trim();
      const distanceM = distanceText === '' ? NaN : Number(distanceText);
      const cable = row.querySelector('.poe-cable').value;
      const factor = cableLossFactors[cable];

      if (!standard || !Number.isFinite(baseW) || baseW <= 0) {
        throw new Error('Revisa el consumo del dispositivo #' + (index + 1) + '. Debe ser mayor que cero.');
      }
      if (!Number.isFinite(distanceM) || distanceM < 1 || distanceM > 250) {
        throw new Error('La distancia del dispositivo #' + (index + 1) + ' debe estar entre 1 y 250 m.');
      }
      if (!Number.isFinite(factor)) {
        throw new Error('Selecciona un tipo de cable válido para el dispositivo #' + (index + 1) + '.');
      }

      const lossW = baseW * distanceM * factor;
      const sourceW = baseW + lossW;
      return {
        number: index + 1,
        standard: standard,
        baseW: baseW,
        distanceM: distanceM,
        cable: cable,
        lossW: lossW,
        sourceW: sourceW,
        standardExceeded: sourceW > standard.maxW
      };
    });

    const totalBeforeMarginW = devices.reduce(function (total, device) {
      return total + device.sourceW;
    }, 0);
    const totalWithMarginW = totalBeforeMarginW * (1 + margin / 100);

    return {
      project: root.querySelector('#poeClientName').value.trim() || 'Cliente MGM',
      margin: margin,
      devices: devices,
      totalBeforeMarginW: totalBeforeMarginW,
      totalWithMarginW: totalWithMarginW,
      recommendation: getSwitchRecommendation(totalWithMarginW, devices.length)
    };
  }

  function getSwitchRecommendation(requiredW, deviceCount) {
    const tier = switchTiers.find(function (option) {
      return requiredW <= option.maxLoadW && deviceCount <= option.maxPorts;
    });
    if (tier) return tier.label;

    if (deviceCount > 48) {
      return 'Usa varios switches: se requieren al menos ' + deviceCount
        + ' puertos y un budget combinado de ' + Math.ceil(requiredW) + ' W o más.';
    }

    const minimumBudget = Math.max(370, Math.ceil(requiredW / 10) * 10);
    return 'Switch de al menos ' + deviceCount + ' puertos y budget de '
      + minimumBudget + ' W o más (confirma la capacidad del modelo).';
  }

  function renderCalculation(calculation) {
    const tableBody = root.querySelector('#poeTableBody');
    tableBody.textContent = '';
    calculation.devices.forEach(function (device) {
      const row = document.createElement('tr');
      const values = [
        device.number,
        device.standard.label + ' (máx. ' + device.standard.maxW + ' W)',
        device.baseW.toFixed(2) + ' W',
        device.distanceM + ' m',
        device.cable === 'copper' ? 'Cobre' : 'CCA',
        device.lossW.toFixed(2) + ' W',
        device.sourceW.toFixed(2) + ' W',
        device.standardExceeded ? 'Excede el estándar' : 'Dentro del estándar'
      ];
      values.forEach(function (value, index) {
        const cell = document.createElement('td');
        cell.textContent = String(value);
        if (index === 7) {
          cell.className = device.standardExceeded ? 'poe-standard-exceeded' : 'poe-standard-ok';
        }
        row.appendChild(cell);
      });
      tableBody.appendChild(row);
    });

    root.querySelector('#poeTotal').textContent = calculation.totalWithMarginW.toFixed(2) + ' W';
    root.querySelector('#poeRecommendation').textContent = calculation.recommendation;

    const exceeded = calculation.devices.filter(function (device) {
      return device.standardExceeded;
    });
    const warning = root.querySelector('#poeStandardWarning');
    warning.hidden = exceeded.length === 0;
    warning.textContent = exceeded.length
      ? 'Atención: ' + exceeded.length + ' dispositivo(s) requieren más potencia que el máximo del estándar seleccionado. Elige un estándar compatible o reduce el consumo antes de dimensionar el equipo.'
      : '';
    errorMessage.hidden = true;
    results.hidden = false;
  }

  function calculate() {
    try {
      const calculation = getDevicesAndMargin();
      renderCalculation(calculation);
      return calculation;
    } catch (error) {
      showError(error.message);
      return null;
    }
  }

  function exportPdf() {
    const calculation = calculate();
    if (!calculation) return;

    if (!window.jspdf || typeof window.jspdf.jsPDF !== 'function') {
      showError('No se pudo cargar la herramienta de PDF. Recarga la página e inténtalo de nuevo.');
      return;
    }

    try {
      const doc = new window.jspdf.jsPDF();
      if (typeof doc.autoTable !== 'function') {
        throw new Error('La extensión de tablas para PDF no está disponible.');
      }

      doc.setFillColor(0, 33, 74);
      doc.rect(0, 0, 210, 38, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(20);
      doc.setFont('helvetica', 'bold');
      doc.text('MGM SEGURIDAD', 15, 17);
      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      doc.text('REPORTE DE BALANCE ENERGETICO PoE', 15, 27);
      doc.text('PROYECTO: ' + calculation.project.toUpperCase(), 15, 34, { maxWidth: 180 });

      doc.setTextColor(32, 33, 36);
      doc.setFontSize(11);
      doc.text('Dispositivos: ' + calculation.devices.length, 15, 50);
      doc.text('Margen global: ' + calculation.margin + '%', 15, 58);
      doc.text('Consumo calculado antes del margen: ' + calculation.totalBeforeMarginW.toFixed(2) + ' W', 15, 66);
      doc.setFont('helvetica', 'bold');
      doc.text('Consumo total con margen: ' + calculation.totalWithMarginW.toFixed(2) + ' W', 15, 74);
      doc.setFont('helvetica', 'normal');
      doc.text(doc.splitTextToSize('Recomendacion: ' + calculation.recommendation, 180), 15, 82);

      doc.autoTable({
        startY: 94,
        head: [['#', 'Estándar', 'Base', 'Distancia', 'Cable', 'Pérdida', 'Req.', 'Estado']],
        body: calculation.devices.map(function (device) {
          return [
            String(device.number),
            device.standard.label,
            device.baseW.toFixed(2) + ' W',
            device.distanceM + ' m',
            device.cable === 'copper' ? 'Cobre' : 'CCA',
            device.lossW.toFixed(2) + ' W',
            device.sourceW.toFixed(2) + ' W',
            device.standardExceeded ? 'Excede' : 'Cumple'
          ];
        }),
        headStyles: { fillColor: [0, 33, 74] },
        styles: { fontSize: 7, cellPadding: 2 },
        margin: { left: 10, right: 10 }
      });
      doc.save('MGM_PoE_Reporte.pdf');
    } catch (error) {
      console.error('[MGM PoE] No se pudo generar el reporte PDF:', error);
      showError('No se pudo generar el reporte PDF. Inténtalo nuevamente.');
    }
  }

  root.querySelector('#poeAddDevice').addEventListener('click', renderDeviceRow);
  root.querySelector('#poeCalculate').addEventListener('click', calculate);
  root.querySelector('#poePdfButton').addEventListener('click', exportPdf);
  devicesContainer.addEventListener('click', function (event) {
    const removeButton = event.target.closest('[data-remove-device]');
    if (!removeButton || devicesContainer.querySelectorAll('.poe-device').length <= 1) return;
    removeButton.closest('.poe-device').remove();
    updateDeviceLabels();
    clearResults();
  });
  devicesContainer.addEventListener('input', clearResults);
  devicesContainer.addEventListener('change', function (event) {
    if (event.target.matches('.poe-preset')) {
      event.target.closest('.poe-device').querySelector('.poe-custom').value = '';
    }
    clearResults();
  });
  root.querySelector('#poeMargin').addEventListener('input', clearResults);
  renderDeviceRow();
})();
