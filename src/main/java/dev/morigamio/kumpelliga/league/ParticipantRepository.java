package dev.morigamio.kumpelliga.league;

import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

interface ParticipantRepository extends JpaRepository<Participant, Long> {
    Optional<Participant> findByNameAndLeagueId(String name, Long leagueId);

    List<Participant> findRankingByLeagueId(long leagueId, Sort criteria);

    List<Participant> findByLeagueIdOrderById(long leagueId);

    boolean existsByNameAndLeagueId(String name, long leagueId);
}
