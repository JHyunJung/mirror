import {useQuery} from '@tanstack/react-query';
import React, {useEffect, useState} from 'react';
import {ItemAPIController} from '../../api/item';
import {ItemRecommendData} from '../../api/types';
import {isValidToken} from '../../utils/auth';
const ItemContext = React.createContext<any>(null);

const ItemContextProvider: React.FC<{children: React.ReactNode}> = ({
  children
}) => {
  const getStatistic = async () => await ItemAPIController.getStatistic();
  const [itemRecommend, setItemRecommend] = useState<ItemRecommendData | null>(
    null
  );
  const [token, setToken] = useState();

  useEffect(() => {
    !token && isValidToken().then(token => setToken(token));
  }, [token]);

  const [update, setUpdate] = useState(false);
  const {data: statistic} = useQuery({
    queryKey: ['item-statistic', update],
    queryFn: getStatistic
  });

  return (
    <ItemContext.Provider
      value={{
        statistic: statistic?.data,
        itemRecommend,
        setItemRecommend,
        setUpdateList: setUpdate
      }}>
      {children}
    </ItemContext.Provider>
  );
};
export {ItemContext};
export default ItemContextProvider;
