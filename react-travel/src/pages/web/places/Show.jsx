
import React, { useEffect, useState, useRef, useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import LayoutWeb from "../../../layouts/Web";
import Api from "../../../api";
import ImageGallery from "react-image-gallery";
import "react-image-gallery/styles/css/image-gallery.css";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";

mapboxgl.accessToken = import.meta.env.VITE_APP_MAPBOX;

function WebPlaceShow() {
    const [place, setPlace] = useState({});
    const mapContainer = useRef(null);
    const { slug } = useParams();

    // Fetch detail tempat wisata
    useEffect(() => {
        const fetchDataPlace = async () => {
            try {
                const response = await Api.get(`/api/web/places/${slug}`);
                const data = response.data.data;

                setPlace(data);

                document.title = `${data.title} - Website Wisata Berbasis GIS (Geographic Information System)`;
            } catch (error) {
                console.error("Gagal mengambil data tempat:", error);
            }
        };

        if (slug) {
            fetchDataPlace();
        }
    }, [slug]);

    // Data gambar galeri
    const images = useMemo(() => {
        return (place.images ?? [])
            .filter((image) => image.image)
            .map((image) => ({
                original: image.image,
                thumbnail: image.image,
            }));
    }, [place.images]);

    // Inisialisasi Mapbox setelah koordinat tersedia
    useEffect(() => {
        const longitude = Number(place.longitude);
        const latitude = Number(place.latitude);

        if (
            !mapContainer.current ||
            place.longitude == null ||
            place.latitude == null ||
            place.longitude === "" ||
            place.latitude === "" ||
            !Number.isFinite(longitude) ||
            !Number.isFinite(latitude) ||
            longitude < -180 ||
            longitude > 180 ||
            latitude < -90 ||
            latitude > 90
        ) {
            return;
        }

        const map = new mapboxgl.Map({
            container: mapContainer.current,
            style: "mapbox://styles/mapbox/streets-v12",
            center: [longitude, latitude],
            zoom: 15,
        });

        new mapboxgl.Marker()
            .setLngLat([longitude, latitude])
            .setPopup(
                new mapboxgl.Popup({ offset: 25 }).setHTML(
                    `<h6>${place.title ?? ""}</h6><hr/><p><i>${place.address ?? ""}</i></p>`
                )
            )
            .addTo(map);

        return () => {
            map.remove();
        };
    }, [
        place.longitude,
        place.latitude,
        place.title,
        place.address,
    ]);

    return (
        <React.Fragment>
            <LayoutWeb>
                <div className="container mt-80">
                    <div className="row">
                        <div className="col-md-7 mb-4">
                            <div className="card border-0 rounded shadow-sm">
                                <div className="card-body">
                                    <h4>{place.title}</h4>

                                    <span className="card-text">
                                        <i className="fa fa-map-marker"></i>{" "}
                                        <i>{place.address}</i>
                                    </span>

                                    <hr />

                                    <ImageGallery items={images} />

                                    <div
                                        dangerouslySetInnerHTML={{
                                            __html: place.description ?? "",
                                        }}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="col-md-5 mb-4">
                            <div className="card border-0 rounded shadow-sm">
                                <div className="card-body">
                                    <h5>
                                        <i className="fa fa-map-marked-alt"></i>{" "}
                                        MAPS
                                    </h5>

                                    <hr />

                                    <div
                                        ref={mapContainer}
                                        className="map-container"
                                        style={{ height: "350px" }}
                                    />

                                    <div className="d-grid gap-2">
                                        <Link
                                            to={`/places/${place.slug}/direction?longitude=${place.longitude}&latitude=${place.latitude}`}
                                            className="float-end btn btn-success btn-block btn-md mt-3"
                                        >
                                            <i className="fa fa-location-arrow"></i>{" "}
                                            OPEN DIRECTION
                                        </Link>
                                    </div>

                                    <hr />

                                    <div className="row">
                                        <div className="col-md-2 col-2">
                                            <div className="icon-info-green">
                                                <i className="fa fa-map-marker-alt"></i>
                                            </div>
                                        </div>

                                        <div className="col-md-10 col-10">
                                            <div className="capt-info fw-bold">
                                                ADDRESS
                                            </div>
                                            <div className="sub-title-info">
                                                <i>{place.address}</i>
                                            </div>
                                        </div>

                                        <div className="col-md-2 col-2">
                                            <div className="icon-info-green">
                                                <i className="fa fa-clock"></i>
                                            </div>
                                        </div>

                                        <div className="col-md-10 col-10">
                                            <div className="capt-info fw-bold">
                                                OFFICE HOURS
                                            </div>
                                            <div className="sub-title-info">
                                                {place.office_hours}
                                            </div>
                                        </div>

                                        <div className="col-md-2 col-2">
                                            <div className="icon-info-green">
                                                <i className="fa fa-phone"></i>
                                            </div>
                                        </div>

                                        <div className="col-md-10 col-10">
                                            <div className="capt-info fw-bold">
                                                PHONE
                                            </div>
                                            <div className="sub-title-info">
                                                {place.phone}
                                            </div>
                                        </div>

                                        <div className="col-md-2 col-2">
                                            <div className="icon-info-green">
                                                <i className="fa fa-globe-asia"></i>
                                            </div>
                                        </div>

                                        <div className="col-md-10 col-10">
                                            <div className="capt-info fw-bold">
                                                WEBSITE
                                            </div>
                                            <div className="sub-title-info">
                                                <a
                                                    href={place.website}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-decoration-none"
                                                >
                                                    {place.website}
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </LayoutWeb>
        </React.Fragment>
    );
}

export default WebPlaceShow;
