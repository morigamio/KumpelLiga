package dev.morigamio.kumpelliga.bet;

import java.math.BigDecimal;
import java.util.List;

record ReadRankingHistoryDTO(Long participantId, String name, List<BigDecimal> values) {
}
