import { useEffect, useState } from 'react';
import {Line} from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    TimeScale,
    Tooltip,
    Legend,
} from 'chart.js';
import 'chartjs-adapter-date-fns';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    TimeScale,
    Tooltip,
    Legend,
);

const COIN_URL = import.meta.env.VITE_COIN_URL;

const CoinChart = ({coinId}) => {
    const [chartData, setChartData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(()=>{
        const fetchChartData = async () => {
            const res = await fetch(`${COIN_URL}/${coinId}/market_chart?vs_currency=usd&days=7`);
            const data = await res.json();

            const prices = data.prices.map((price)=>({
                x: price[0],
                y: price[1]
            }))
            setChartData({
                datasets: [
                    {
                        label: 'Price',
                        data: prices,
                        fill: true,
                        backgroundColor: 'rgba(75, 192, 192, 0.2)',
                        borderColor: 'rgb(75, 192, 192)',
                        tension: 0.3,
                }]
            });
            setLoading(false);
        }
        fetchChartData();
    },[coinId])

    if (loading) return <div>Loading Chart...</div>;

    return <div style={{marginTop: '30px', marginBottom: '30px'}}>
        <Line data={chartData} 
            options={
                {responsive : true, 
                    plugins: {
                    legend: { display: false,},
                    tooltip: {mode : 'index', intersect: false}
                    },
                    scales: {
                        x: {
                            type: 'time',
                            time: {
                                unit: 'day',
                            },
                            ticks: {
                                autoskip: true,
                                maxTicksLimit: 7
                            },
                        },
                        y: {
                            ticks: {
                                callback: (value) => `$${value.toLocaleString()}`,                 
                                },
                        },
                    },               
            }
            }/>
    </div>
}

export default CoinChart;