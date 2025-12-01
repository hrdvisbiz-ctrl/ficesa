/**
 * Hook untuk download CV PDF
 * Bold Brutalism Design - Sharp, direct interaction
 */

export const useDownloadPDF = () => {
  const downloadCV = () => {
    const link = document.createElement('a');
    link.href = '/Ficesa-Retna-Nurmarisa-CV.pdf';
    link.download = 'Ficesa-Retna-Nurmarisa-CV.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return { downloadCV };
};
