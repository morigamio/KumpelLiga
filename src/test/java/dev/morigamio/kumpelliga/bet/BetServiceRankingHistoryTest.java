package dev.morigamio.kumpelliga.bet;

import dev.morigamio.kumpelliga.exception.InvalidRankingSortException;
import org.junit.jupiter.api.Test;

import java.math.BigDecimal;
import java.util.Arrays;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

// Anna (7) wins 3 points with 2 bets on gameday 1 and 5 points with 1 bet on gameday 2.
// Ben (9) wins 2 points with 1 bet on gameday 1 and does not bet on gameday 2.
// Carla (11) never bets.
class BetServiceRankingHistoryTest {

    private final Map<Long, String> namesById = new LinkedHashMap<>(Map.of(7L, "Anna", 9L, "Ben", 11L, "Carla"));

    private final List<GamedayWinnings> rows = List.of(
            new GamedayWinnings(7L, 1, new BigDecimal("3.00"), 2),
            new GamedayWinnings(9L, 1, new BigDecimal("2.00"), 1),
            new GamedayWinnings(7L, 2, new BigDecimal("5.00"), 1)
    );

    @Test
    void totalAddsUpPointsAndKeepsTheValueOnGamedaysWithoutBets() {
        Map<String, List<BigDecimal>> history = valuesByName(BetService.buildRankingHistory(namesById, rows, "total"));

        assertValues(history.get("Anna"), "3", "8");
        assertValues(history.get("Ben"), "2", "2");
        assertValues(history.get("Carla"), "0", "0");
    }

    @Test
    void averageDividesThePointsSoFarByTheBetsSoFar() {
        Map<String, List<BigDecimal>> history = valuesByName(BetService.buildRankingHistory(namesById, rows, "average"));

        assertValues(history.get("Anna"), "1.50", "2.67");
        assertValues(history.get("Ben"), "2", "2");
        assertValues(history.get("Carla"), "0", "0");
    }

    @Test
    void withoutPaidBetsEveryoneGetsAnEmptyLine() {
        List<ReadRankingHistoryDTO> history = BetService.buildRankingHistory(namesById, List.of(), "total");

        assertThat(history).hasSize(3).allSatisfy(line -> assertThat(line.values()).isEmpty());
    }

    @Test
    void unknownMetricIsRejected() {
        assertThatThrownBy(() -> BetService.buildRankingHistory(namesById, rows, "avrage"))
                .isInstanceOf(InvalidRankingSortException.class);
    }

    private Map<String, List<BigDecimal>> valuesByName(List<ReadRankingHistoryDTO> history) {
        Map<String, List<BigDecimal>> byName = new LinkedHashMap<>();
        history.forEach(line -> byName.put(line.name(), line.values()));
        return byName;
    }

    // compares numbers by value, so 8 equals 8.00
    private void assertValues(List<BigDecimal> actual, String... expected) {
        assertThat(actual)
                .usingElementComparator(BigDecimal::compareTo)
                .containsExactly(Arrays.stream(expected).map(BigDecimal::new).toArray(BigDecimal[]::new));
    }
}
