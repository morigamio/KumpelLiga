package dev.morigamio.kumpelliga.bet;

import dev.morigamio.kumpelliga.league.Participant;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

interface BetRepository extends JpaRepository<Bet,Long> {
    boolean existsByParticipantIdAndGameId(Long participantId, Long gameId);
    List<Bet> findByIsPaidFalse();
    List<Bet> findByParticipantId(Long id);
    List<Bet> findByParticipantAndGame_GameDay(Participant participant, int gameDay);

    List<Bet> findByParticipant_League_IdAndIsPaidTrue(long leagueId);

    @Query("""
            select new dev.morigamio.kumpelliga.bet.GamedayWinnings(b.participant.id, b.game.gameDay, sum(b.winnings), count(b))
            from Bet b
            where b.participant.league.id = :leagueId and b.isPaid = true
            group by b.participant.id, b.game.gameDay
            order by b.game.gameDay
            """)
    List<GamedayWinnings> sumPaidWinningsPerGameday(long leagueId);
}
