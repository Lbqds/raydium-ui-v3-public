import { Box } from '@chakra-ui/react'

export function TVChart({ baseToken, quoteToken }: { baseToken: string; quoteToken: string }) {
  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone
  const baseUrl = `https://birdeye.so/tv-widget/${baseToken}/${quoteToken}?chain=solana`
  return (
    <Box height={'100%'} id="Price Chart">
      <iframe
        height="100%"
        width="100%"
        title="Price Chart"
        allow="clipboard-write"
        allowFullScreen
        src={`${baseUrl}&viewMode=base%2Fquote&chartInterval=15&chartType=CANDLE&chartTimezone=${encodeURIComponent(
          timezone
        )}&chartLeftToolbar=show&theme=dark`}
      />
    </Box>
  )
}
