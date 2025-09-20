import { useEffect, useState } from "react";
import type { MovieSummary } from "../../../domain/entities/movie-summary";
import { getMovies } from "../../../infrastructure/movies/service";
import { Col, Row } from "antd";
import { MovieCard } from "../../components/movieCard/movieCard";

export function Home() {
    const [movies, setMovies] = useState<MovieSummary[]>([]);

    async function fetch() {
        const { data } = await getMovies();
        setMovies(data.results);
    }

    useEffect(() => {
        fetch();
    }, []);

    return (
        <div className="container">
            <Row gutter={[24, 24]}>
                {movies.map((movie) => (
                    <Col span={4}>
                        <div key={movie.id} className="col-3">
                            <MovieCard movie={movie} />
                        </div>
                    </Col>
                ))}
            </Row>
        </div>
    );
}
