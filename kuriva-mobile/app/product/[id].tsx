import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/common/Button';
import { ReportModal } from '@/components/common/ReportModal';
import { SaveCollectionModal } from '@/components/common/SaveCollectionModal';
import { EmptyState } from '@/components/common/StateView';
import { AffiliateDisclosureBanner } from '@/components/product/AffiliateDisclosureBanner';
import { RADII, SPACING } from '@/constants/theme';
import { usePrototype } from '@/context/PrototypeContext';
import { useTheme } from '@/hooks/useTheme';

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { colors } = useTheme();
  const { getProduct, isItemSaved, reportedTargets } = usePrototype();
  const [saveOpen, setSaveOpen] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);

  const product = getProduct(id ?? null);

  if (!product) {
    return (
      <View style={[styles.screen, { backgroundColor: colors.bgCanvas }]}>
        <EmptyState title="Item not found" description="Try browsing Explore or Categories." />
      </View>
    );
  }

  const saved = isItemSaved(product.id);
  const reportedNote = reportedTargets[product.id];

  return (
    <View style={[styles.screen, { backgroundColor: colors.bgCanvas }]}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={[styles.verifiedPill, { backgroundColor: colors.bgSuccessSoft }]}>
          <Text style={[styles.verifiedText, { color: colors.textSuccess }]}>
            ✓ Demo partner (prototype) · {product.partnerName}
          </Text>
        </View>

        <Text style={[styles.title, { color: colors.textPrimary }]}>{product.title}</Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>{product.subtitle}</Text>

        <View style={styles.priceRow}>
          <Text style={[styles.price, { color: colors.textPrimary }]}>{product.priceLabel}</Text>
          <Text style={[styles.rating, { color: colors.textIndigo }]}>★ {product.rating}</Text>
        </View>

        <View
          style={[
            styles.card,
            { backgroundColor: colors.bgSurface, borderColor: colors.borderSubtle },
          ]}
        >
          <Text style={[styles.cardTitle, { color: colors.textPrimary }]}>Key highlights</Text>
          {product.highlights.map((item) => (
            <Text key={item} style={[styles.bullet, { color: colors.textSecondary }]}>
              • {item}
            </Text>
          ))}
        </View>

        {/* Transparent affiliate disclosure placed ABOVE external partner CTA */}
        <AffiliateDisclosureBanner text={product.disclosureText} />

        <Button
          label={`Visit ${product.partnerName} →`}
          onPress={() => router.push(`/leaving/${product.id}`)}
        />

        <View style={styles.secondaryRow}>
          <View style={styles.flexOne}>
            <Button
              label={saved ? '★ Saved in Collection' : '☆ Save to Collection'}
              onPress={() => setSaveOpen(true)}
              variant="secondary"
            />
          </View>
          <View style={styles.flexOne}>
            <Button
              label={reportedNote ? 'Reported ✓' : 'Report Listing'}
              onPress={() => setReportOpen(true)}
              variant="outline"
            />
          </View>
        </View>

        {reportedNote ? (
          <Text style={[styles.reportedHint, { color: colors.textSecondary }]}>
            Last report: {reportedNote}
          </Text>
        ) : null}
      </ScrollView>

      <SaveCollectionModal
        visible={saveOpen}
        itemId={product.id}
        itemTitle={product.title}
        onClose={() => setSaveOpen(false)}
      />

      <ReportModal
        visible={reportOpen}
        targetId={product.id}
        onClose={() => setReportOpen(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { padding: SPACING.md, gap: SPACING.md, paddingBottom: SPACING.xxl },
  verifiedPill: {
    alignSelf: 'flex-start',
    paddingHorizontal: SPACING.sm + 4,
    paddingVertical: SPACING.xs + 2,
    borderRadius: RADII.pill,
  },
  verifiedText: { fontSize: 12, fontWeight: '700' },
  title: { fontSize: 24, fontWeight: '700', lineHeight: 30 },
  subtitle: { fontSize: 15, lineHeight: 22 },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  price: { fontSize: 22, fontWeight: '700' },
  rating: { fontSize: 14, fontWeight: '700' },
  card: {
    borderRadius: RADII.lg,
    borderWidth: 1,
    padding: SPACING.md,
    gap: SPACING.xs + 2,
  },
  cardTitle: { fontSize: 15, fontWeight: '700', marginBottom: 2 },
  bullet: { fontSize: 14, lineHeight: 20 },
  secondaryRow: { flexDirection: 'row', gap: SPACING.sm },
  flexOne: { flex: 1 },
  reportedHint: { fontSize: 12 },
});
