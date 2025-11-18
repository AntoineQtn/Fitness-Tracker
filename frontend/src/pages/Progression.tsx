import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faChartLine} from "@fortawesome/free-solid-svg-icons";

export default function Progression() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                    {/* icône + texte ici */}
                    <FontAwesomeIcon icon={faChartLine} /> Progression
                </h1>
                <p className="text-gray-600">
                    {/* description ici */}
                    Visualisez votre progression ici
                </p>
            </div>
        </div>
    );
}