package dev.morigamio.kumpelliga.exception;

public class InvalidRankingSortException extends RuntimeException {
    public InvalidRankingSortException(String sortBy) {
        super("Unknown ranking sort '%s', use 'total' or 'average'".formatted(sortBy));
    }
}
