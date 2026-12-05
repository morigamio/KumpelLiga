package dev.morigamio.kumpelliga.league;

import dev.morigamio.kumpelliga.account.Account;
import jakarta.persistence.*;
import lombok.Getter;

import java.util.ArrayList;
import java.util.List;

@Entity
@Getter
public class League {

    @Id
    @GeneratedValue
    private Long id;

    @Column(unique = true)
    private String name;

    private String password;

    @ManyToOne
    private Account admin;

    @OneToMany(mappedBy = "league", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Participant> participants;

    protected League(){}

    protected League (String name, String password, Account admin){
        this.name = name;
        this.admin = admin;
        this.password = password;
        this.participants = new ArrayList<>();
        this.participants.add(new Participant(admin, this));
    }

    public boolean hasParticipant(long participantId){
        return participants.stream().anyMatch(p -> p.getId().equals(participantId));
    }
}
