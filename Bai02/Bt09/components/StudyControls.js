
import React from 'react';
import {
  View,
  Text,
  Pressable,
} from 'react-native';

import { useTheme } from '../constants/theme';
import { Button } from './UI';

export default function StudyControls({
  rating,
  onRate,
  onPrevious,
  onNext,
  isFirst,
  isLast,
}) {
  const t = useTheme();

  const hasRating =
    rating === 'known' ||
    rating === 'review';

  const options = [
    {
      id: 'review',
      emoji: '💧',
      title: 'Cần ôn tập',
      sub: 'Tưới thêm nước',
      bg: t.warningBg,
      ink: t.warning,
    },
    {
      id: 'known',
      emoji: '🌱',
      title: 'Đã nhớ',
      sub: 'Gieo mầm mới',
      bg: t.successBg,
      ink: t.success,
    },
  ];

  return (
    <View style={{ gap: 12 }}>

      {/* Nút đánh giá từ vựng */}
      <View
        style={{
          flexDirection: 'row',
          gap: 10,
        }}
      >
        {options.map((item) => (
          <Pressable
            key={item.id}
            accessibilityRole="button"
            accessibilityState={{
              selected: rating === item.id,
            }}
            onPress={() => onRate(item.id)}
            style={{
              flex: 1,
              borderWidth: 2,
              borderColor:
                rating === item.id
                  ? item.ink
                  : 'transparent',
              backgroundColor: item.bg,
              padding: 13,
              borderRadius: 19,
              alignItems: 'center',
              gap: 4,
            }}
          >
            <Text style={{ fontSize: 24 }}>
              {item.emoji}
            </Text>

            <Text
              style={{
                fontSize: 14,
                fontWeight: '900',
                color: item.ink,
              }}
            >
              {item.title}
            </Text>

            <Text
              style={{
                fontSize: 11,
                color: item.ink,
                textAlign: 'center',
              }}
            >
              {rating === item.id
                ? '✓ Đã chọn'
                : item.sub}
            </Text>
          </Pressable>
        ))}
      </View>

      {/* Thông báo trạng thái đánh giá */}
      <View
        style={{
          padding: 12,
          borderRadius: 14,
          backgroundColor: hasRating
            ? t.successBg
            : t.warningBg,
        }}
      >
        <Text
          style={{
            color: hasRating
              ? t.success
              : t.warning,
            fontSize: 12,
            fontWeight: '700',
            textAlign: 'center',
            lineHeight: 18,
          }}
        >
          {hasRating
            ? '✓ Đã đánh giá từ vựng. Bạn có thể tiếp tục!'
            : 'Hãy chọn Đã nhớ hoặc Cần ôn tập để tiếp tục.'}
        </Text>
      </View>

      {/* Điều hướng Flashcard */}
      <View
        style={{
          flexDirection: 'row',
          gap: 10,
        }}
      >
        <Button
          style={{ flex: 1 }}
          variant="secondary"
          disabled={isFirst}
          onPress={onPrevious}
        >
          ‹ Quay lại
        </Button>

        <Button
          style={{ flex: 1 }}
          disabled={!hasRating}
          onPress={onNext}
        >
          {isLast
            ? 'Hoàn thành ✓'
            : 'Tiếp theo ›'}
        </Button>
      </View>

    </View>
  );
}
