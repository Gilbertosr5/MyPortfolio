/** Renderiza um texto em que trechos entre **asteriscos** aparecem em <strong>. */
export const Emphasis = ({ text }: { text: string }) => (
  <>
    {text.split('**').map((part, index) =>
      index % 2 === 1 ? <strong key={index}>{part}</strong> : part,
    )}
  </>
);
