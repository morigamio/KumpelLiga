import {Pressable, ScrollView, StyleSheet, View} from 'react-native';
import SketchArrow from './sub/SketchArrow';
import GameCard from './GameCard';
import {Game} from '../api/games';
import {Bet, Prediction} from '../api/bets';
import HandText from './sub/HandText';

type Props = {
  gameday: number;
  games: Game[] | null;
  canGoBack: boolean;
  canGoForward: boolean;
  myBetsByGame: Record<number, Bet>;
  onPick: (game: Game, prediction: Prediction) => Promise<void>;
  onDouble: (game: Game) => Promise<void>;
  onChange: (gameday: number) => void;
};

const Gameday = ({gameday, games, canGoBack, canGoForward, myBetsByGame, onPick, onDouble, onChange}: Props) => {
  const isDoubleUsed = (games ?? []).some(game =>
    myBetsByGame[game.id]?.isDouble && new Date(game.matchTime).getTime() <= Date.now());

  return (
    <View style={styles.gameday}>
      <View style={styles.switcher}>
        <Pressable style={[styles.arrow, !canGoBack && styles.disabled]} disabled={!canGoBack} onPress={() => onChange(gameday - 1)}>
          <SketchArrow direction="left" />
        </Pressable>
        <HandText style={styles.title}>{gameday}. Spieltag</HandText>
        <Pressable style={[styles.arrow, !canGoForward && styles.disabled]} disabled={!canGoForward} onPress={() => onChange(gameday + 1)}>
          <SketchArrow direction="right" />
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.games}>
        {(games ?? []).map((game, index) => <GameCard key={game.id} game={game} index={index} bet={myBetsByGame[game.id]} isDoubleUsed={isDoubleUsed} onPick={onPick} onDouble={onDouble} />)}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  gameday: {
    flex: 1,
    marginTop: 16,
  },
  switcher: {
    height: 44,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  arrow: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabled: {
    opacity: 0.25,
  },
  title: {
    flex: 1,
    textAlign: 'center',
    fontSize: 26,
    color: '#26262b',
  },
  games: {
    paddingBottom: 24,
  },
});

export default Gameday;
