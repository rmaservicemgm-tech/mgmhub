(function () {
  const root = document.getElementById('mgm-dori-wrapper');
  if (!root) return;

  const form = root.querySelector('#doriForm');
  const errorMessage = root.querySelector('#doriError');
  const results = root.querySelector('#doriResults');
  const thresholds = [
    { key: 'detect', label: 'Detección', density: 25 },
    { key: 'observe', label: 'Observación', density: 62 },
    { key: 'recognize', label: 'Reconocimiento', density: 125 },
    { key: 'identify', label: 'Identificación', density: 250 }
  ];

  function getCalculation() {
    const megapixels = Number(root.querySelector('#doriResolution').value);
    const lens = Number(root.querySelector('#doriLens').value);
    const targetDistance = Number(root.querySelector('#doriDistance').value);
    const sensorWidth = Number(root.querySelector('#doriSensor').value);
    const horizontalPixels = {
      2: 1920,
      4: 2560,
      5: 2592,
      8: 3840
    }[megapixels];

    if (!horizontalPixels || !Number.isFinite(lens) || lens < 1
      || !Number.isFinite(targetDistance) || targetDistance <= 0
      || !Number.isFinite(sensorWidth) || sensorWidth <= 0) {
      throw new Error('Ingresa una distancia mayor que cero y una focal de al menos 1 mm.');
    }

    const ranges = thresholds.map(function (threshold) {
      return {
        key: threshold.key,
        label: threshold.label,
        density: threshold.density,
        distance: (horizontalPixels * lens) / (threshold.density * sensorWidth)
      };
    });

    const estimatedLevel = ranges.slice().reverse().find(function (range) {
      return targetDistance <= range.distance;
    });

    return {
      megapixels: megapixels,
      lens: lens,
      targetDistance: targetDistance,
      sensorWidth: sensorWidth,
      ranges: ranges,
      estimatedLevel: estimatedLevel || null
    };
  }

  function showError(message) {
    errorMessage.textContent = message;
    errorMessage.hidden = false;
    results.hidden = true;
  }

  function renderCalculation(calculation) {
    errorMessage.hidden = true;
    results.hidden = false;

    calculation.ranges.forEach(function (range) {
      root.querySelector('#doriRange' + range.key.charAt(0).toUpperCase() + range.key.slice(1)).textContent =
        range.distance.toFixed(1) + ' m';
    });
    root.querySelector('#doriTargetLabel').textContent = calculation.targetDistance.toFixed(1);

    const status = root.querySelector('#doriStatus');
    status.dataset.level = calculation.estimatedLevel ? calculation.estimatedLevel.key : 'none';
    status.textContent = calculation.estimatedLevel
      ? 'A ' + calculation.targetDistance.toFixed(1) + ' m, el alcance estimado cumple el nivel de '
        + calculation.estimatedLevel.label.toLowerCase() + ' ('
        + calculation.estimatedLevel.density + ' px/m).'
      : 'La distancia evaluada supera el alcance estimado de detección. Revisa la lente, la resolución o la ubicación de la cámara.';

    const tableBody = root.querySelector('#doriTableBody');
    tableBody.textContent = '';
    calculation.ranges.forEach(function (range) {
      const row = document.createElement('tr');
      const values = [
        range.label,
        range.density + ' px/m',
        range.distance.toFixed(1) + ' m',
        calculation.targetDistance <= range.distance ? 'Sí' : 'No'
      ];
      values.forEach(function (value, index) {
        const cell = document.createElement('td');
        cell.textContent = value;
        if (index === 3) cell.className = 'dori-compliance';
        row.appendChild(cell);
      });
      tableBody.appendChild(row);
    });
  }

  function calculate() {
    try {
      const calculation = getCalculation();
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
      doc.text('MEMORIA TECNICA DE COBERTURA OPTICA (DORI)', 15, 27);
      doc.text('Fecha: ' + new Date().toLocaleDateString(), 15, 33);

      doc.setTextColor(32, 33, 36);
      doc.setFontSize(12);
      doc.setFont('helvetica', 'bold');
      doc.text('1. PARAMETROS DEL SISTEMA', 15, 51);
      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      doc.text('Resolucion: ' + calculation.megapixels + ' MP', 15, 60);
      doc.text('Lente / focal: ' + calculation.lens + ' mm', 15, 67);
      doc.text('Ancho de sensor: ' + calculation.sensorWidth + ' mm', 15, 74);
      doc.text('Distancia evaluada: ' + calculation.targetDistance + ' m', 15, 81);
      doc.setFont('helvetica', 'bold');
      doc.text('2. RESULTADO ESTIMADO', 15, 94);
      doc.setFont('helvetica', 'normal');
      const statusText = root.querySelector('#doriStatus').textContent;
      doc.text(doc.splitTextToSize(statusText, 180), 15, 102);

      doc.autoTable({
        startY: 117,
        head: [['Nivel DORI', 'Densidad', 'Alcance maximo', 'Cumple']],
        body: calculation.ranges.map(function (range) {
          return [
            range.label,
            range.density + ' px/m',
            range.distance.toFixed(1) + ' m',
            calculation.targetDistance <= range.distance ? 'Si' : 'No'
          ];
        }),
        headStyles: { fillColor: [0, 33, 74] },
        styles: { fontSize: 9 }
      });
      doc.save('MGM_Reporte_DORI_' + calculation.targetDistance + 'm.pdf');
    } catch (error) {
      console.error('[MGM DORI] No se pudo generar el reporte PDF:', error);
      showError('No se pudo generar el reporte PDF. Inténtalo nuevamente.');
    }
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    calculate();
  });
  root.querySelector('#doriPdfButton').addEventListener('click', exportPdf);
})();
