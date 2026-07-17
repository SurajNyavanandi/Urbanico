import { useNavigation } from '@react-navigation/native';
import HomeScreen from '@/screens/HomeScreen';

export default function HomeRoute() {
  const navigation = useNavigation();
  
  return <HomeScreen navigation={navigation} />;
}