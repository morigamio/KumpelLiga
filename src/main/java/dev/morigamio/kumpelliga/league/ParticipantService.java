package dev.morigamio.kumpelliga.league;

import dev.morigamio.kumpelliga.exception.InvalidRankingSortException;
import dev.morigamio.kumpelliga.exception.ResourceAlreadyExistsException;
import lombok.extern.slf4j.Slf4j;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.Comparator;
import java.util.List;
import java.util.Optional;

@Slf4j
@Service
public class ParticipantService {
    private final ParticipantRepository participantRepository;

    ParticipantService(ParticipantRepository participantRepository) {
        this.participantRepository = participantRepository;
    }

    // an account can join a league only once (unique constraint on account + league)
    public Participant addParticipant(Participant participant) {
        try {
            return participantRepository.saveAndFlush(participant);
        } catch (DataIntegrityViolationException e) {
            throw new ResourceAlreadyExistsException(Participant.class, participant.getName());
        }
    }

    public Optional<Participant> findByNameAndLeagueId(String name, long leagueId) {
        return participantRepository.findByNameAndLeagueId(name, leagueId);
    }

    public boolean existsByNameAndLeagueId(String name, long leagueId) {
        return participantRepository.existsByNameAndLeagueId(name, leagueId);
    }

    public Optional<Participant> findById(long participantId) {
        return participantRepository.findById(participantId);
    }

    public List<Participant> findByLeagueIdOrderById(long leagueId) {
        return participantRepository.findByLeagueIdOrderById(leagueId);
    }

    public void removeParticipant(Participant participant) {
        participantRepository.delete(participant);
    }

    // "total" sorts by points, "average" by average points per paid bet.
    // The average is computed in Java and not stored, so the database can't sort by it.
    public List<Participant> rankingByLeagueId(long leagueId, String sortBy) {
        return switch (sortBy) {
            case "total" -> participantRepository.findRankingByLeagueId(leagueId, Sort.by(Sort.Direction.DESC, "balance"));
            case "average" -> participantRepository.findRankingByLeagueId(leagueId, Sort.unsorted()).stream()
                    .sorted(Comparator.comparing(Participant::avgWinRate).reversed())
                    .toList();
            default -> throw new InvalidRankingSortException(sortBy);
        };
    }
}
