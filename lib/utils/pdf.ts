export async function exportResumePDF(filename = 'resume.pdf') {
  const element = document.getElementById('resume-preview')
  if (!element) throw new Error('Resume element not found')

  const html2canvas = (await import('html2canvas')).default
  const jsPDF = (await import('jspdf')).jsPDF

  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    backgroundColor: '#ffffff',
    logging: false,
  })

  const imgData = canvas.toDataURL('image/png')
  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'px',
    format: 'a4',
  })

  const pdfWidth = pdf.internal.pageSize.getWidth()
  const pdfHeight = pdf.internal.pageSize.getHeight()
  const imgWidth = canvas.width
  const imgHeight = canvas.height
  const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight)

  const x = (pdfWidth - imgWidth * ratio) / 2
  const y = 0

  pdf.addImage(imgData, 'PNG', x, y, imgWidth * ratio, imgHeight * ratio)
  pdf.save(filename)
}
