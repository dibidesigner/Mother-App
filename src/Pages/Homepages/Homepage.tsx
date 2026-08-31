import Herosection from './Herosection';
import Members from './Members';
import Schemes from './Schemes';
import Applicationprocess from './Applicationprocess';
import Importantlink from './Importantlink';

export default function Homepage() {
    return (
        <div className="w-full ">
            <Herosection />
            <Members />
            <Schemes />
            <Applicationprocess />
            <Importantlink />
        </div>
    );
}