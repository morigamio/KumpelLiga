package dev.morigamio.kumpelliga.bet;

import java.math.BigDecimal;

record GamedayWinnings(Long participantId, int gameDay, BigDecimal winnings, long betCount) {
}
