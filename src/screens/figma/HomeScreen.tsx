import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';

import type { RootStackParamList } from '../../navigation/types';
import { figmaColors } from '../../components/FigmaAuth';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

const menuKeys = [
  'applications',
  'users',
  'vehicles',
  'finance',
  'cargo',
  'monitoring',
] as const;

const tabs = ['tabHome', 'tabOrders', 'tabCreate', 'tabChat', 'tabMore'] as const;

export function HomeScreen(_props: Props) {
  const { t } = useTranslation();

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={local.safe}>
      <ScrollView
        contentContainerStyle={local.content}
        showsVerticalScrollIndicator={false}>
        <View style={local.topBar}>
          <Text style={local.userTitle}>{t('figma.dashboardTitle')}</Text>
          <View style={local.headerRight}>
            <Text style={local.lang}>RU</Text>
            <Text style={local.headset}>?</Text>
          </View>
        </View>

        <View style={local.promos}>
          <View style={local.promoBlue}>
            <Text style={local.promoText}>{t('figma.discount')}</Text>
            <Text style={local.percent}>%</Text>
          </View>
          <View style={local.promoPink}>
            <Text style={local.promoText}>{t('figma.cashback')}</Text>
          </View>
        </View>

        <View style={local.menuGrid}>
          {menuKeys.map((key, index) => (
            <Pressable key={key} style={local.menuItem}>
              <View style={local.menuIcon}>
                <Text style={local.menuIconText}>{index + 1}</Text>
              </View>
              <Text style={local.menuLabel}>{t(`figma.${key}`)}</Text>
            </Pressable>
          ))}
        </View>

        <Text style={local.sectionTitle}>{t('figma.activeOrders')}</Text>
        <View style={local.orderCard}>
          <View style={local.orderTop}>
            <Text style={local.orderId}>{t('figma.orderId')}</Text>
            <Text style={local.statusPill}>{t('figma.orderStatus')}</Text>
          </View>
          <Text style={local.orderTitle}>{t('figma.orderTitle')}</Text>
          <Text style={local.price}>{t('figma.orderPrice')}</Text>
          <View style={local.route}>
            <View style={local.routeDot} />
            <Text style={local.routeText}>{t('figma.routeFrom')}</Text>
          </View>
          <View style={local.route}>
            <View style={[local.routeDot, local.routeDotEnd]} />
            <Text style={local.routeText}>{t('figma.routeTo')}</Text>
          </View>
        </View>
      </ScrollView>

      <View style={local.tabBar}>
        {tabs.map((tab, index) => (
          <Pressable key={tab} style={local.tab}>
            <View style={[local.tabIcon, index === 2 && local.tabIconActive]} />
            <Text style={[local.tabText, index === 2 && local.tabTextActive]}>
              {t(`figma.${tab}`)}
            </Text>
          </Pressable>
        ))}
      </View>
    </SafeAreaView>
  );
}

const local = StyleSheet.create({
  safe: {
    backgroundColor: figmaColors.cyan,
    flex: 1,
  },
  content: {
    paddingHorizontal: 14,
    paddingBottom: 84,
  },
  topBar: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingBottom: 10,
    paddingTop: 4,
  },
  userTitle: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '900',
  },
  headerRight: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 12,
  },
  lang: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '900',
  },
  headset: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '900',
  },
  promos: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 10,
  },
  promoBlue: {
    backgroundColor: '#1299FF',
    borderRadius: 8,
    flex: 1,
    minHeight: 58,
    overflow: 'hidden',
    padding: 9,
  },
  promoPink: {
    backgroundColor: '#FF3977',
    borderRadius: 8,
    flex: 1,
    minHeight: 58,
    padding: 9,
  },
  promoText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '900',
    lineHeight: 14,
  },
  percent: {
    color: '#FFCB2F',
    fontSize: 34,
    fontWeight: '900',
    position: 'absolute',
    right: 10,
    top: 12,
  },
  menuGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  menuItem: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 9,
    height: 66,
    justifyContent: 'center',
    width: '31.7%',
  },
  menuIcon: {
    alignItems: 'center',
    borderColor: '#9DE9F5',
    borderRadius: 8,
    borderWidth: 1,
    height: 24,
    justifyContent: 'center',
    marginBottom: 5,
    width: 24,
  },
  menuIconText: {
    color: figmaColors.cyanDark,
    fontSize: 10,
    fontWeight: '900',
  },
  menuLabel: {
    color: '#52636D',
    fontSize: 9,
    fontWeight: '800',
    textAlign: 'center',
  },
  sectionTitle: {
    color: '#1D313B',
    fontSize: 14,
    fontWeight: '900',
    marginBottom: 8,
    marginTop: 14,
  },
  orderCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
  },
  orderTop: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  orderId: {
    color: '#53626C',
    fontSize: 11,
    fontWeight: '800',
  },
  statusPill: {
    borderColor: '#8EDFF0',
    borderRadius: 999,
    borderWidth: 1,
    color: figmaColors.cyanDark,
    fontSize: 9,
    fontWeight: '800',
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  orderTitle: {
    color: '#152630',
    fontSize: 16,
    fontWeight: '900',
    marginBottom: 8,
  },
  price: {
    color: figmaColors.cyanDark,
    fontSize: 15,
    fontWeight: '900',
    marginBottom: 10,
  },
  route: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 7,
    marginTop: 4,
  },
  routeDot: {
    backgroundColor: figmaColors.green,
    borderRadius: 4,
    height: 8,
    width: 8,
  },
  routeDotEnd: {
    backgroundColor: '#FF6B6B',
  },
  routeText: {
    color: '#53626C',
    flex: 1,
    fontSize: 10,
    lineHeight: 14,
  },
  tabBar: {
    backgroundColor: '#FFFFFF',
    borderTopColor: '#DDE5E9',
    borderTopWidth: StyleSheet.hairlineWidth,
    bottom: 0,
    flexDirection: 'row',
    height: 58,
    left: 0,
    paddingTop: 7,
    position: 'absolute',
    right: 0,
  },
  tab: {
    alignItems: 'center',
    flex: 1,
    gap: 4,
  },
  tabIcon: {
    backgroundColor: '#DDE5E9',
    borderRadius: 8,
    height: 16,
    width: 16,
  },
  tabIconActive: {
    backgroundColor: figmaColors.cyan,
  },
  tabText: {
    color: '#9AA5AC',
    fontSize: 8,
    fontWeight: '800',
  },
  tabTextActive: {
    color: figmaColors.cyanDark,
  },
});
