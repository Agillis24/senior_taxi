/** Připojí jednopísmenné předložky a spojky pevnou mezerou, aby nezůstaly na konci řádku. */
export function nbsp(text: string) {
  const join = (t: string) => t.replace(/(^|[\s(])([aikosuvz]) /gi, "$1$2\u00a0");
  // Dvakrát kvůli dvojicím jako „i u vás“
  return join(join(text));
}
