package dev.morigamio.kumpelliga.league;

record ReadLeagueSummaryDTO(long id, String name, String admin) {

    public static ReadLeagueSummaryDTO from(League league) {
        return new ReadLeagueSummaryDTO(
                league.getId(),
                league.getName(),
                league.getAdmin().getName()
        );
    }
}
