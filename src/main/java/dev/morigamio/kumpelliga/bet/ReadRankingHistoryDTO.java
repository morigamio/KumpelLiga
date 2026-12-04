package dev.morigamio.kumpelliga.bet;

import java.math.BigDecimal;
import java.util.List;

// one line of the history chart: values[0] belongs to gameday 1, values[1] to gameday 2, and so on
record ReadRankingHistoryDTO(Long participantId, String name, List<BigDecimal> values) {
}
