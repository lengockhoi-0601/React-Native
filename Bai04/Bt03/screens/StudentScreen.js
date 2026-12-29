
import React, {
  useState, useEffect, useRef, useCallback,
} from 'react';

import {
  View, Text, TextInput, ScrollView,
  FlatList, Alert, TouchableOpacity,
  ActivityIndicator, RefreshControl,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { saveStudent, deleteStudent } from '../database/database';
import { searchStudents } from '../database/studentTools';
import { getGrade, gradeColor } from '../constants/theme';

import {
  Heading, Button, Field, Chip,
  Empty, Sheet, IconButton, Card, Progress,
} from '../components/UI';

import StudentCard from '../components/StudentCard';

const emptyForm = {
  code: '',
  fullname: '',
  email: '',
  phone: '',
  score: '',
  class_id: null,
};

const sorts = [
  ['name', 'Họ tên A–Z'],
  ['name_desc', 'Họ tên Z–A'],
  ['score', 'Điểm cao → thấp'],
  ['score_asc', 'Điểm thấp → cao'],
  ['newest', 'Mới nhất'],
];

export default function StudentScreen({
  theme: t, classes, refresh, version,
  openNew = false, onNewHandled,
  notify, refreshing, onRefresh,
}) {
  const [students, setStudents] = useState([]);
  const [detail, setDetail] = useState(null);
  const [keyword, setKeyword] = useState('');
  const [classId, setClassId] = useState(null);
  const [sort, setSort] = useState('name');

  const [form, setForm] = useState(emptyForm);
  const [visible, setVisible] = useState(false);
  const [filters, setFilters] = useState(false);

  const [loading, setLoading] = useState(true);
  const [queryError, setQueryError] = useState('');
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);
  const [retry, setRetry] = useState(0);

  const lock = useRef(false);

  useEffect(() => {
    let active = true;

    setLoading(true);
    setQueryError('');

    searchStudents(keyword, classId, sort)
      .then(data => {
        if (active) setStudents(data);
      })
      .catch(e => {
        if (active) {
          setStudents([]);
          setQueryError(e.message);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [keyword, classId, sort, version, retry]);

  useEffect(() => {
    if (classId !== null && !classes.some(c => c.id === classId)) {
      setClassId(null);
    }
  }, [classes, classId]);

  const openAdd = useCallback(() => {
    if (!classes.length) {
      notify('Hãy tạo lớp học trước.', 'error');
      return;
    }

    setForm({
      ...emptyForm,
      class_id: classId ?? classes[0].id,
    });

    setFormError('');
    setVisible(true);
  }, [classes, classId, notify]);

  useEffect(() => {
    if (openNew) {
      openAdd();
      onNewHandled?.();
    }
  }, [openNew, openAdd, onNewHandled]);

  const openEdit = student => {
    setForm({
      ...student,
      email: student.email || '',
      phone: student.phone || '',
      score: String(student.score),
    });

    setFormError('');
    setVisible(true);
  };

  const change = (key, value) =>
    setForm(previous => ({ ...previous, [key]: value }));

  const handleSave = async () => {
    if (lock.current) return;

    lock.current = true;
    setSaving(true);
    setFormError('');

    try {
      await saveStudent(form);
      setVisible(false);
      notify('Đã lưu thông tin sinh viên.');

      try {
        await refresh();
      } catch (e) {
        notify('Đã lưu nhưng chưa làm mới: ' + e.message, 'error');
      }

      setRetry(x => x + 1);
    } catch (e) {
      setFormError(e.message);
    } finally {
      lock.current = false;
      setSaving(false);
    }
  };

  const handleDelete = student => {
    Alert.alert(
      'Xóa sinh viên',
      `Bạn có chắc muốn xóa ${student.fullname}?`,
      [
        { text: 'Hủy', style: 'cancel' },
        {
          text: 'Xóa',
          style: 'destructive',
          onPress: async () => {
            if (lock.current) return;
            lock.current = true;

            try {
              await deleteStudent(student.id);
              notify('Đã xóa sinh viên.');

              try {
                await refresh();
              } catch (e) {
                notify('Đã xóa nhưng chưa làm mới: ' + e.message, 'error');
              }

              setRetry(x => x + 1);
            } catch (e) {
              notify(e.message, 'error');
            } finally {
              lock.current = false;
            }
          },
        },
      ]
    );
  };

  return (
    <View style={{ flex: 1 }}>
      <View style={{
        paddingHorizontal: 18,
        paddingTop: 14,
        paddingBottom: 8,
      }}>
        <Heading
          theme={t}
          subtitle="Tra cứu, cập nhật và quản lý hồ sơ sinh viên."
        >
          Sinh viên
        </Heading>

        <View style={{
          flexDirection: 'row', gap: 9, alignItems: 'center',
        }}>
          <View style={{
            flex: 1, flexDirection: 'row',
            alignItems: 'center', backgroundColor: t.surface,
            borderColor: t.border, borderWidth: 1,
            borderRadius: 14, paddingHorizontal: 12,
            minHeight: 48,
          }}>
            <Ionicons name="search-outline" size={20} color={t.muted} />

            <TextInput
              value={keyword}
              onChangeText={setKeyword}
              placeholder="Tìm tên hoặc MSSV..."
              placeholderTextColor={t.muted}
              style={{
                flex: 1, color: t.text,
                paddingVertical: 12,
                paddingHorizontal: 9, fontSize: 14,
              }}
            />

            {keyword !== '' && (
              <TouchableOpacity
                onPress={() => setKeyword('')}
                accessibilityLabel="Xóa tìm kiếm"
              >
                <Ionicons name="close-circle" size={20} color={t.muted} />
              </TouchableOpacity>
            )}
          </View>

          <IconButton
            theme={t}
            icon="options-outline"
            label="Lọc và sắp xếp"
            onPress={() => setFilters(true)}
          />
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          style={{ marginTop: 12 }}
        >
          <Chip
            theme={t}
            title="Tất cả"
            selected={classId === null}
            onPress={() => setClassId(null)}
          />

          {classes.map(c => (
            <Chip
              key={c.id}
              theme={t}
              title={c.name}
              selected={classId === c.id}
              onPress={() => setClassId(c.id)}
            />
          ))}
        </ScrollView>

        <View style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginTop: 5,
        }}>
          <Text style={{ color: t.muted, fontSize: 13, fontWeight: '700' }}>
            {loading ? 'Đang tải...' : students.length + ' sinh viên'}
          </Text>

          <TouchableOpacity onPress={() => setFilters(true)}>
            <Text style={{
              color: t.primary, fontSize: 12, fontWeight: '700',
            }}>
              {sorts.find(s => s[0] === sort)?.[1]} ⌄
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {queryError ? (
        <View style={{ padding: 18 }}>
          <Text style={{ color: t.danger, marginBottom: 12 }}>
            {queryError}
          </Text>

          <Button
            theme={t}
            title="Thử lại"
            onPress={() => setRetry(x => x + 1)}
          />
        </View>
      ) : loading && students.length === 0 && !refreshing ? (
        <ActivityIndicator color={t.primary} style={{ margin: 24 }} />
      ) : (
        <FlatList
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={[t.primary]}
              tintColor={t.primary}
            />
          }
          data={students}
          keyExtractor={s => String(s.id)}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{
            paddingHorizontal: 18,
            paddingTop: 7,
            paddingBottom: 100,
          }}
          renderItem={({ item }) => (
            <StudentCard
              student={item}
              theme={t}
              onDetail={() => setDetail(item)}
              onEdit={() => openEdit(item)}
              onDelete={() => handleDelete(item)}
            />
          )}
          ListEmptyComponent={
            <Empty theme={t} message="Không tìm thấy sinh viên." />
          }
        />
      )}

      <View style={{ position: 'absolute', right: 18, bottom: 15 }}>
        <Button
          theme={t}
          title="Thêm sinh viên"
          icon="add"
          onPress={openAdd}
          style={{ borderRadius: 24, elevation: 4, paddingHorizontal: 18 }}
        />
      </View>

      {/* HỒ SƠ CHI TIẾT */}

      <Sheet
        theme={t}
        visible={!!detail}
        title="Hồ sơ sinh viên"
        onClose={() => setDetail(null)}
      >
        {detail && (
          <>
            <Card theme={t} style={{
              backgroundColor: t.navy,
              borderColor: t.secondary,
              alignItems: 'center', padding: 22,
            }}>
              <View style={{
                width: 70, height: 70, borderRadius: 35,
                backgroundColor: '#FFFFFF22',
                justifyContent: 'center', alignItems: 'center',
              }}>
                <Ionicons name="person" color={t.gold} size={37} />
              </View>

              <Text style={{
                color: '#FFFFFF', fontSize: 23,
                fontWeight: '800', marginTop: 12,
                textAlign: 'center',
              }}>
                {detail.fullname}
              </Text>

              <Text style={{ color: t.gold, marginTop: 6, fontWeight: '700' }}>
                {detail.code}
              </Text>
            </Card>

            <Card theme={t}>
              {[
                ['school-outline', 'Lớp học', detail.class_name],
                ['mail-outline', 'Email', detail.email || 'Chưa cập nhật'],
                ['call-outline', 'Điện thoại', detail.phone || 'Chưa cập nhật'],
              ].map(([ic, label, value]) => (
                <View key={label} style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 12, paddingVertical: 10,
                }}>
                  <Ionicons name={ic} size={22} color={t.primary} />

                  <View style={{ flex: 1 }}>
                    <Text style={{ color: t.muted, fontSize: 12 }}>
                      {label}
                    </Text>
                    <Text style={{
                      color: t.text, fontWeight: '700', marginTop: 3,
                    }}>
                      {value}
                    </Text>
                  </View>
                </View>
              ))}
            </Card>

            <Card theme={t}>
              <Text style={{ color: t.muted, fontWeight: '700' }}>
                Điểm học tập
              </Text>

              <Text style={{
                color: gradeColor(detail.score, t),
                fontSize: 32,
                fontWeight: '800',
                marginVertical: 8,
              }}>
                {Number(detail.score).toFixed(1)} / 10 · {getGrade(detail.score)}
              </Text>

              <Progress
                theme={t}
                value={detail.score * 10}
                color={gradeColor(detail.score, t)}
              />
            </Card>

            <Button
              theme={t}
              icon="checkmark"
              title="Đóng hồ sơ"
              onPress={() => setDetail(null)}
            />
          </>
        )}
      </Sheet>

      {/* BỘ LỌC VÀ SẮP XẾP */}

      <Sheet
        theme={t}
        visible={filters}
        title="Lọc và sắp xếp"
        onClose={() => setFilters(false)}
      >
        <Text style={{ color: t.text, fontWeight: '800', marginBottom: 10 }}>
          Lớp học
        </Text>

        <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
          <Chip
            theme={t}
            title="Tất cả"
            selected={classId === null}
            onPress={() => setClassId(null)}
          />

          {classes.map(c => (
            <Chip
              key={c.id}
              theme={t}
              title={c.name}
              selected={classId === c.id}
              onPress={() => setClassId(c.id)}
            />
          ))}
        </View>

        <Text style={{ color: t.text, fontWeight: '800', marginVertical: 12 }}>
          Sắp xếp theo
        </Text>

        {sorts.map(([key, label]) => (
          <TouchableOpacity
            key={key}
            onPress={() => setSort(key)}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              paddingVertical: 13,
              borderBottomWidth: 1,
              borderColor: t.border,
            }}
          >
            <Ionicons
              name={sort === key ? 'radio-button-on' : 'radio-button-off'}
              size={22}
              color={sort === key ? t.primary : t.muted}
            />

            <Text style={{
              color: t.text, marginLeft: 12,
              fontWeight: sort === key ? '700' : '400',
            }}>
              {label}
            </Text>
          </TouchableOpacity>
        ))}

        <Button
          theme={t}
          title="Xem kết quả"
          onPress={() => setFilters(false)}
          style={{ marginTop: 18 }}
        />

        <Button
          theme={t}
          title="Đặt lại bộ lọc"
          secondary
          onPress={() => {
            setClassId(null);
            setSort('name');
          }}
          style={{ marginTop: 8 }}
        />
      </Sheet>

      {/* FORM THÊM VÀ SỬA SINH VIÊN */}

      <Sheet
        theme={t}
        visible={visible}
        title={form.id ? 'Cập nhật sinh viên' : 'Thêm sinh viên mới'}
        busy={saving}
        onClose={() => setVisible(false)}
      >
        <Field
          theme={t}
          label="Mã sinh viên *"
          value={form.code}
          autoCapitalize="characters"
          onChangeText={v => change('code', v)}
        />

        <Field
          theme={t}
          label="Họ và tên *"
          value={form.fullname}
          onChangeText={v => change('fullname', v)}
        />

        <Field
          theme={t}
          label="Email"
          value={form.email}
          autoCapitalize="none"
          keyboardType="email-address"
          onChangeText={v => change('email', v)}
        />

        <Field
          theme={t}
          label="Số điện thoại"
          value={form.phone}
          keyboardType="phone-pad"
          onChangeText={v => change('phone', v)}
        />

        <Field
          theme={t}
          label="Điểm (0–10) *"
          value={form.score}
          keyboardType="decimal-pad"
          onChangeText={v => change('score', v.replace(',', '.'))}
        />

        <Text style={{ color: t.text, fontWeight: '700', marginBottom: 10 }}>
          Lớp học *
        </Text>

        <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
          {classes.map(c => (
            <Chip
              key={c.id}
              theme={t}
              title={c.name}
              selected={form.class_id === c.id}
              onPress={() => change('class_id', c.id)}
            />
          ))}
        </View>

        {!!formError && (
          <Text style={{ color: t.danger, marginVertical: 10 }}>
            {formError}
          </Text>
        )}

        <Button
          theme={t}
          title={saving ? 'Đang lưu...' : 'Lưu hồ sơ'}
          icon="checkmark-circle-outline"
          disabled={saving}
          onPress={handleSave}
          style={{ marginTop: 12 }}
        />
      </Sheet>
    </View>
  );
}
