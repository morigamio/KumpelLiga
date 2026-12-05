package dev.morigamio.kumpelliga.game;

import jakarta.transaction.Transactional;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
class GamePersistence {

    private final GameRepository gameRepository;
    private final GameDayRepository gameDayRepository;

    GamePersistence(GameRepository gameRepository, GameDayRepository gameDayRepository) {
        this.gameRepository = gameRepository;
        this.gameDayRepository = gameDayRepository;
    }

    @Transactional
    public void storeGames(List<Game> games) {
        gameRepository.saveAll(games);
    }

    public List<Game> findAll() {
        return gameRepository.findAll();
    }

    public List<Game> findByGameDay(int gameDay) {
        return gameRepository.findByGameDay(gameDay);
    }

    public Optional<Game> findById(Long id){
        return gameRepository.findById(id);
    }

    public Optional<Game> findByHomeTeamAndAwayTeam(String homeTeam, String awayTeam){
        return gameRepository.findByHomeTeamAndAwayTeam(homeTeam, awayTeam);
    }

    public Optional<Game> findFirstUnfinishedGame(){
        return gameRepository.findFirstByIsFinishedFalseOrderByMatchTimeAsc();
    }

    public List<GameDay> findAllGameDays(){
        return gameDayRepository.findAll();
    }

    public int countGameDays(){
        return (int) gameDayRepository.count();
    }

    public Optional<GameDay> findGameDay(int id){
        return gameDayRepository.findById(id);
    }

    public void storeGameDay(GameDay gameDay) {
        gameDayRepository.save(gameDay);
    }
}
