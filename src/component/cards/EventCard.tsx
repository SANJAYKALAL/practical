import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import React from 'react';
import { EventCardProps } from './eventCardProps';
import SvgIndex from '../../assets/svgIndex';
import { styles } from './eventCard.style';

const EventCard: React.FC<EventCardProps> = ({ item, onFavPress }) => {
  return (
    <View style={styles.card}>
      <Image source={{ uri: item.event_profile_img }} style={styles.image} />

      <View style={styles.content}>
        <View style={styles.titleRow}>
          <Text style={styles.title} numberOfLines={1}>
            {item.event_name}
          </Text>

          <TouchableOpacity activeOpacity={0.7} style={styles.arrow}>
            <SvgIndex.backArrow />
          </TouchableOpacity>
        </View>

        <View style={styles.dateRow}>
          <Text style={styles.date}>07.06.2022 - 13.06.2022</Text>

          <Text style={styles.location}>
            {item.city}, <Text>{item.country}</Text>
          </Text>
        </View>

        <Text style={styles.price}>
          €{item.event_price_from} - <Text>€{item.event_price_to}</Text>
        </Text>

        <View style={styles.bottomRow}>
          <View style={styles.tags}>
            {item.danceStyles?.map(style => (
              <TouchableOpacity key={style.ds_name} style={styles.tag}>
                <Text style={styles.tagText}>{style.ds_name}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.actions}>
            <TouchableOpacity activeOpacity={0.7}>
              <SvgIndex.share />
            </TouchableOpacity>

            <TouchableOpacity activeOpacity={0.7} onPress={onFavPress}>
              {item.isFavorite === 1 ? (
                <SvgIndex.heartOuterLine />
              ) : (
                <SvgIndex.heart />
              )}
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};

export default EventCard;
