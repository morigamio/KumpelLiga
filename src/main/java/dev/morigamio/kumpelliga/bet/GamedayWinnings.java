package dev.morigamio.kumpelliga.bet;

import java.math.BigDecimal;

// winnings and number of settled bets of one participant on one gameday
record GamedayWinnings(Long participantId, int gameDay, BigDecimal winnings, long betCount) {
}
