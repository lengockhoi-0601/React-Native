export const QUESTS = [
  {
    id: 'react',
    title: 'Chinh phục React Native',
    category: 'Học tập',
    icon: '⌘',
    minutes: 30,
    xp: 100,
    description: 'Luyện tập React Native và hoàn thành một bài thực hành.',
  },
  {
    id: 'book',
    title: 'Khám phá tri thức',
    category: 'Đọc sách',
    icon: '✦',
    minutes: 20,
    xp: 50,
    description: 'Đọc và ghi lại một điều mới mẻ.',
  },
  {
    id: 'fitness',
    title: 'Rèn luyện thể chất',
    category: 'Rèn luyện',
    icon: '⚔',
    minutes: 15,
    xp: 75,
    description: 'Dành thời gian vận động phù hợp với bản thân.',
  },
];

export const RANKS = [
  { name: 'Tân binh', roman: 'I', xp: 0 },
  { name: 'Nhà thám hiểm', roman: 'II', xp: 100 },
  { name: 'Hiệp sĩ', roman: 'III', xp: 250 },
  { name: 'Thủ lĩnh', roman: 'IV', xp: 500 },
  { name: 'Huyền thoại', roman: 'V', xp: 1000 },
];

export function duration(quest, demo) {
  return demo ? 12 : quest.minutes * 60;
}

export function getRank(xp) {
  return RANKS.reduce(
    (result, rank, index) => xp >= rank.xp ? index : result,
    0
  );
}

export function initial(demo = true) {
  return {
    demo,
    bankedXP: 0,
    round: 1,
    active: null,
    startedAt: null,
    quests: Object.fromEntries(
      QUESTS.map(q => [
        q.id,
        { elapsed: 0, done: false },
      ])
    ),
    reward: null,
    sequence: 0,
  };
}

export function totalXP(state) {
  return state.bankedXP + QUESTS.reduce(
    (sum, q) => sum + (state.quests[q.id].done ? q.xp : 0),
    0
  );
}

export function visibleElapsed(state, id, now) {
  const quest = QUESTS.find(q => q.id === id);

  return Math.min(
    duration(quest, state.demo),
    state.quests[id].elapsed +
      (state.active === id
        ? Math.max(0, (now - state.startedAt) / 1000)
        : 0)
  );
}

function advance(state, now) {
  if (!state.active) return state;

  const quest = QUESTS.find(q => q.id === state.active);
  const elapsed = visibleElapsed(state, quest.id, now);

  if (elapsed < duration(quest, state.demo)) {
    return state;
  }

  const before = totalXP(state);
  const after = before + quest.xp;

  return {
    ...state,
    quests: {
      ...state.quests,
      [quest.id]: { elapsed, done: true },
    },
    active: null,
    startedAt: null,
    sequence: state.sequence + 1,
    reward: {
      id: state.sequence + 1,
      quest: quest.title,
      xp: quest.xp,
      newRank: getRank(after) > getRank(before),
      rank: getRank(after),
    },
  };
}

export function reducer(state, action) {
  switch (action.type) {
    case 'newRound':
      if (!QUESTS.every(q => state.quests[q.id].done)) {
        return state;
      }

      return {
        ...initial(state.demo),
        bankedXP: totalXP(state),
        round: state.round + 1,
        sequence: state.sequence,
      };

    case 'reset':
      return {
        ...initial(state.demo),
        sequence: state.sequence,
      };

    case 'mode':
      return {
        ...initial(action.demo),
        sequence: state.sequence,
      };

    case 'dismiss':
      return { ...state, reward: null };

    case 'tick':
      return advance(state, action.now);

    case 'toggle': {
      if (!QUESTS.some(q => q.id === action.id)) {
        return state;
      }

      let next = advance(state, action.now);

      if (next.quests[action.id].done) {
        return next;
      }

      if (next.active) {
        const id = next.active;

        next = {
          ...next,
          quests: {
            ...next.quests,
            [id]: {
              elapsed: visibleElapsed(next, id, action.now),
              done: false,
            },
          },
          active: null,
          startedAt: null,
        };

        if (id === action.id) return next;
      }

      return {
        ...next,
        active: action.id,
        startedAt: action.now,
      };
    }

    default:
      return state;
  }
}